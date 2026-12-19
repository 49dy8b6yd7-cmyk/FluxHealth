import importlib.util, pathlib, unittest
P=pathlib.Path(__file__).resolve().parents[1]/"tools"/"split-private-app.py"
if not P.exists():P=pathlib.Path(__file__).with_name("split-private-app.py")
S=importlib.util.spec_from_file_location("split_private_app",P)
M=importlib.util.module_from_spec(S);S.loader.exec_module(M)

class SplitTests(unittest.TestCase):
    def test_preserve_order_inline_json_and_remote_script(self):
        source=b'<!doctype html><style id="x" media="screen">.x{color:red}</style><script id="j" type="application/json">{"demo":true}</script><script src="https://example.org/a.js"></script><script id="boot">var s="<style>";</script><style>.x{color:blue}</style>'
        shell,assets,manifest=M.split(source)
        self.assertTrue(manifest["roundtripExact"])
        self.assertEqual(manifest["sourceSha256"],M.digest(source))
        self.assertEqual(manifest["stylesheetCount"],2)
        self.assertEqual(manifest["executableScriptCount"],1)
        self.assertIn(b'{"demo":true}',shell)
        self.assertIn(b'https://example.org/a.js',shell)
        self.assertIn(b'media="screen"',shell)
        self.assertEqual(list(assets),["css/01-x.css","js/legacy/01-boot.js","css/02-inline.css"])
        self.assertEqual(assets["js/legacy/01-boot.js"],b'var s="<style>";')
        self.assertLess(shell.index(b'css/01-x.css'),shell.index(b'js/legacy/01-boot.js'))
        self.assertLess(shell.index(b'js/legacy/01-boot.js'),shell.index(b'css/02-inline.css'))
    def test_duplicate_blocks_get_unique_paths(self):
        shell,assets,m=M.split(b'<script>x=1;</script><script>x=1;</script>')
        self.assertEqual(len(assets),2)
        self.assertEqual(list(assets.values()),[b'x=1;',b'x=1;'])
        self.assertTrue(m["roundtripExact"])
    def test_unsupported_semantics_fail_closed(self):
        with self.assertRaises(ValueError):M.split(b'<script defer>x=1;</script>')
    def test_unicode_roundtrip(self):
        _,_,m=M.split('<style>.x::before{content:"Ω"}</style><script>var v="é";</script>'.encode())
        self.assertTrue(m["roundtripExact"])

if __name__=="__main__":unittest.main()
