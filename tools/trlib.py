# Helpers for building the Turkish pages from the English ones.
import io, re
def rd(p): return io.open(p, encoding='utf-8').read()
def wr(p, s): io.open(p, 'w', encoding='utf-8', newline='').write(s)
def rep(s, pairs, where=''):
    for a, b in pairs:
        n = s.count(a)
        assert n == 1, f'{where}: {n}x {a[:70]!r}'
        s = s.replace(a, b)
    return s
def alt_links(en_path):
    tr_path = '/tr' + en_path
    return (f'<link rel="alternate" hreflang="en" href="https://isocentre.org{en_path}">\n'
            f'<link rel="alternate" hreflang="tr" href="https://isocentre.org{tr_path}">\n'
            f'<link rel="alternate" hreflang="x-default" href="https://isocentre.org{en_path}">\n')
def add_alts(s, en_path):
    c = f'<link rel="canonical" href="https://isocentre.org{en_path}">\n'
    if 'hreflang="tr"' in s: return s
    assert s.count(c) == 1, en_path
    return s.replace(c, c + alt_links(en_path))
def deepen(s, up):
    """Point shared files one folder further up (for pages moved under /tr/)."""
    for attr in ('href', 'src'):
        s = re.sub(attr + r'="(\.\./)*(assets/|manifest\.webmanifest)', lambda m: f'{attr}="{up}{m.group(2)}', s)
    return s
