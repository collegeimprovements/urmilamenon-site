from playwright.sync_api import sync_playwright
from pathlib import Path
import os,json
base='http://127.0.0.1:4173'
def page(width):
 p=b.new_page(viewport={'width':width,'height':852},is_mobile=width<700,has_touch=width<700,device_scale_factor=1.5)
 p.set_default_timeout(5500)
 p.route('https://**/*',lambda r:r.abort())
 p.on('pageerror',lambda e: print('ERROR',e))
 p.on('response',lambda r: print(r.status,r.url) if r.status>=400 and 'favicon' not in r.url or r.url.endswith('2027.mp4') else None)
 p.goto(base+'/',wait_until='domcontentloaded');p.wait_for_timeout(450)
 p.add_style_tag(content='*{scroll-behavior:auto!important;transition:none!important}')
 return p
def shot(p,name,h):
 p.screenshot(path=os.environ.get('SHOTS','/mnt/data')+'/'+name+'.png',clip={'x':0,'y':0,'width':p.viewport_size['width'],'height':h})
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.environ['CHROME'],args=['--no-sandbox'])
 p=page(1440)
 print('desktop width',p.evaluate('document.documentElement.scrollWidth'))
 menu=p.locator('.desktop34')
 for name,button in [('Desktop-Books','Book & Community'),('Desktop-Insights','Insights & Media')]:
  btn=menu.get_by_role('button',name=button);btn.click()
  shot(p,name,320)
  p.keyboard.press('Escape');assert btn.get_attribute('aria-expanded')=='false'
 p.close()
 p=page(390)
 print('mobile width',p.evaluate('document.documentElement.scrollWidth'))
 p.get_by_role('button',name='Open menu').tap()
 menu=p.locator('.mobile34')
 for name,button in [('Mobile-Books','Book & Community'),('Mobile-Insights','Insights & Media')]:
  menu.get_by_role('button',name=button).tap()
  assert menu.get_by_role("button",name=button).get_attribute("aria-expanded")=="true"
  shot(p,name,852)
 p.get_by_role('button',name='Close menu').tap()
 p.locator('.marks33').evaluate('e=>scrollTo(0,e.getBoundingClientRect().top+scrollY-105)')
 p.wait_for_timeout(300);shot(p,'Phone-Logos',690)
 p.locator('.reel-cover').tap()
 p.wait_for_url('**/speaker-reel')
 p.wait_for_timeout(500)
 shot(p,'Phone-Reel',795)
 # The homepage tap already mounts and starts the player; the cover only remains on a direct visit.
 if p.locator('.reel-cover').count():p.locator('.reel-cover').tap()
 v=p.locator('video').first
 p.wait_for_timeout(1800)
 print('Playback',v.evaluate('v=>[v.currentSrc,v.currentTime,v.paused,v.muted,v.playsInline,v.duration,v.error?.message]'))
 print('seek',v.evaluate('v=>{v.currentTime=175;return v.currentTime}'))
 p.wait_for_timeout(1100)
 print('after seek',v.evaluate('v=>[v.currentTime,v.paused,v.error?.message]'))
 p.locator('header a[href="#contact"]').first.tap()
 p.wait_for_timeout(1000)
 print('cta',p.locator('#contact').bounding_box())
 p.locator('#enquiry-name').fill('Local test')
 p.locator('#enquiry-email').fill('invalid')
 p.locator('form button[type=submit]').first.tap()
 print('invalid rejected',p.locator('#enquiry-email').evaluate('e=>!e.validity.valid'))
 p.locator('#enquiry-email').fill('review@example.com')
 p.locator('[name=message]').fill('Local preview test')
 p.route('**/api/contact',lambda r:r.fulfill(json={'ok':True}))
 with p.expect_request('**/api/contact') as req:p.locator('form button[type=submit]').first.tap()
 print('payload',req.value.post_data_json)
 p.wait_for_timeout(500)
 print('success',p.get_by_text('Thank you — your enquiry',exact=False).count())
 b.close()
