#!/usr/bin/env python3
"""Split an authorized private HTML application into a reversible private test ZIP.

The generated bundle is PRIVATE: it may include personal data in executable scripts.
Never commit or publish the output. This tool does not sanitize or certify runtime parity.
"""
import argparse, hashlib, json, pathlib, re, zipfile
from html.parser import HTMLParser

def digest(b): return hashlib.sha256(b).hexdigest()

class Blocks(HTMLParser):
    def __init__(self, source):
        super().__init__(convert_charrefs=False)
        self.source = source
        self.offsets = [0]
        for m in re.finditer("\n", source): self.offsets.append(m.end())
        self.current = None
        self.blocks = []
    def absolute_pos(self):
        line, col = self.getpos()
        return self.offsets[line-1] + col
    def handle_starttag(self, tag, attrs):
        if tag not in ("style", "script"): return
        a = dict(attrs)
        if tag == "script" and ("src" in a or a.get("type","").lower() not in ("","text/javascript","application/javascript")): return
        allowed = {"id", "type"} if tag == "script" else {"id", "media", "type"}
        if set(a) - allowed: raise ValueError(f"Unsupported inline {tag} attributes; refusing to change execution semantics")
        start = self.absolute_pos()
        opening = self.get_starttag_text()
        if self.current: raise ValueError("Nested raw block")
        self.current = (tag, a, start, start+len(opening), opening)
    def handle_endtag(self, tag):
        if not self.current or self.current[0] != tag: return
        kind, attrs, start, body, opening = self.current
        endbody = self.absolute_pos()
        closing = re.match(r"</"+tag+r"\s*>", self.source[endbody:],re.I)
        if not closing: raise ValueError("Could not establish exact closing boundary")
        end = endbody+closing.end()
        self.blocks.append((kind,attrs,start,body,endbody,end,opening,closing.group(0)))
        self.current = None

def quote(v):
    from html import escape
    return '"'+escape(str(v),quote=True)+'"'

def split(source):
    text = source.decode("utf-8")
    parser = Blocks(text);parser.feed(text);parser.close()
    if parser.current: raise ValueError("Unclosed inline block")
    assets={}; rows=[]; segments=[]; cursor=0; counts={"style":0,"script":0}
    for kind,attrs,start,body,endbody,end,opening,closing in parser.blocks:
        counts[kind]+=1
        name=re.sub(r"[^a-zA-Z0-9_-]+","-",attrs.get("id") or "inline")[:80]
        path=f"{'css' if kind=='style' else 'js/legacy'}/{counts[kind]:02d}-{name}.{ 'css' if kind=='style' else 'js'}"
        content=text[body:endbody]
        assets[path]=content.encode("utf-8")
        if kind=="style":
            attr="".join(f" {key}={quote(attrs[key])}" for key in ("id","media","type") if key in attrs)
            replacement=f'<link rel="stylesheet"{attr} href="{path}">'
        else:
            replacement=opening[:-1]+f' src="{path}">'+closing
        segments.extend([text[cursor:start],replacement]);cursor=end
        rows.append(dict(kind=kind,path=path,sha256=digest(assets[path]),bytes=len(assets[path]),opening=opening,closing=closing,replacement=replacement))
    segments.append(text[cursor:]);shell="".join(segments)
    restored=shell
    for row in rows:
        assert restored.count(row["replacement"])==1,"Non-unique replacement"
        restored=restored.replace(row["replacement"],row["opening"]+assets[row["path"]].decode("utf-8")+row["closing"],1)
    if restored.encode("utf-8")!=source: raise AssertionError("Byte-for-byte roundtrip failed")
    manifest={"private":True,"sourceSha256":digest(source),"sourceBytes":len(source),"shellSha256":digest(shell.encode()),"stylesheetCount":counts["style"],"executableScriptCount":counts["script"],"roundtripExact":True,"runtimeParityVerified":False,"assets":rows}
    return shell.encode("utf-8"),assets,manifest

def main():
    p=argparse.ArgumentParser(description=__doc__);p.add_argument("source");p.add_argument("output");args=p.parse_args()
    src=pathlib.Path(args.source).resolve();out=pathlib.Path(args.output).resolve()
    if out.suffix.lower()!=".zip":p.error("output must be a ZIP")
    # Never create a private release artifact in a git worktree.
    if any((q/".git").exists() for q in [out.parent,*out.parents]):p.error("Private output cannot be written within a Git worktree")
    shell,assets,manifest=split(src.read_bytes())
    with zipfile.ZipFile(out,"x",compression=zipfile.ZIP_DEFLATED) as z:
        z.writestr("index.html",shell)
        for path,blob in assets.items():z.writestr(path,blob)
        z.writestr("private-build-manifest.json",json.dumps(manifest,indent=2)+"\n")
    if zipfile.ZipFile(out).testzip() is not None:raise AssertionError("ZIP integrity failure")
    print(json.dumps({k:v for k,v in manifest.items() if k!="assets"}))
if __name__=="__main__":main()
