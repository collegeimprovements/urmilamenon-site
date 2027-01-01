from urllib.request import build_opener,ProxyHandler,Request
from urllib.robotparser import RobotFileParser
from lxml import html,etree
import struct
op=build_opener(ProxyHandler({}))
base='https://urmilamenon.com'
def get(path,ua='WhatsApp/2.24'):
 r=op.open(Request('http://127.0.0.1:4173'+path,headers={'User-Agent':ua}))
 assert r.status==200
 return r
bots=RobotFileParser()
bots.parse(get('/robots.txt').read().decode().splitlines())
for el in etree.fromstring(get('/sitemap.xml').read()).findall('.//{*}loc'):
 for ua in ['Googlebot','OAI-SearchBot']:
  assert bots.can_fetch(ua,el.text)
  assert b'<main' in get(el.text[len(base):],ua).read()
doc=html.fromstring(get('/speaker-reel').read())
tags={x.get('property'):x.get('content') for x in doc.xpath('//meta[@property]')}
assert all(tags.get('og:'+x) for x in ['url','title','description','image','type'])
assert tags['og:url']==base+'/speaker-reel'
r=get(tags['og:image'].removeprefix(base))
assert r.headers['Content-Type']=='image/jpeg'
data=r.read()
assert data[:2]==b'\xff\xd8' and struct.unpack('>HH',data.split(b'\xff\xc0')[1][3:7])==(630,1200)
print('Crawler checks passed, WhatsApp OG card JPEG 1200x630',len(data),'bytes',tags['og:title'])
