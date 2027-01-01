from playwright.sync_api import sync_playwright
import os
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.environ['CHROME'],args=['--no-sandbox'])
 for width in (320,375,430,768,1024,1280,1366,1440):
  p=b.new_page(viewport=dict(width=width,height=740));p.set_default_timeout(3500);p.route("https://**",lambda r:r.abort())
  p.goto('http://127.0.0.1:4173/',wait_until='domcontentloaded');p.wait_for_timeout(250)
  desk=p.locator('.desktop34').is_visible()
  if not desk:p.get_by_role('button',name='Open menu').click()
  menu=p.locator('.desktop34' if desk else '.mobile34')
  menu.get_by_role('button',name='Insights & Media').click()
  print(width,desk,p.evaluate('document.documentElement.scrollWidth'),menu.bounding_box(),p.locator('header').bounding_box())
  menu.get_by_role('link',name='Engagements').click()
  p.wait_for_url('**/engagements');p.close()
 b.close()
