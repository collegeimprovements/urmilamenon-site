from lxml import html,etree
from pathlib import Path
from urllib.parse import urlsplit,unquote
import collections,json
root=Path('dist')
base='https://urmilamenon.com'
routes=[x.text[len(base):] for x in etree.parse('dist/sitemap.xml').findall('.//{*}loc')]
docs={path:html.parse(str(root/(path[1:] or 'index')).replace('dist/index','dist/index')+'.html') for path in routes}
titles=[];descs=[];links=set();missing=set();hashes=set();no=set()
for path,d in docs.items():
 titles+=d.xpath('//title/text()');descs+=d.xpath('//meta[@name="description"]/@content')
 assert d.xpath('//link[@rel="canonical"]/@href')==[base+path]
 assert d.xpath('//meta[@name="robots"]/@content')[0].startswith('index,follow')
 assert d.xpath('//main') and json.loads(d.xpath('//script[@type="application/ld+json"]/text()')[0])['url']==base+path
 if len(d.xpath('//h1'))!=1:no.add(path)
 for url in d.xpath('//a/@href|//img/@src|//video/@poster|//video/@src|//meta[@property="og:image"]/@content'):
  if url.startswith(base):url=url[len(base):]
  if not url.startswith(('/','#')):continue
  u=urlsplit(url);t=u.path or path;links.add(t)
  if t not in docs and not (root/unquote(t[1:])).is_file():missing.add(t)
  elif u.fragment and t in docs and not docs[t].xpath('//*[@id=$frag]',frag=unquote(u.fragment)):hashes.add((t,u.fragment))
print('Pages, titles, descriptions',len(docs),len(set(titles)),len(set(descs)),'Unlinked',set(docs)-links,'missing',missing,'hashes',hashes,'h1',no)
print('duplicates', [k for k,v in collections.Counter(titles+descs).items() if v>1])
