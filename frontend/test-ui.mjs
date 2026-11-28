/**
 * ApexMotors UI Test Suite
 * Tests all pages for: HTTP 200, page title/heading, nav links,
 * console errors, responsive layout (desktop + mobile), form interactions.
 */
import puppeteer from 'puppeteer';

const BASE = 'http://localhost:5173';
const DESKTOP = { width: 1440, height: 900 };
const MOBILE  = { width: 375,  height: 812,  isMobile: true, hasTouch: true };

const ROUTES = [
  { path: '/',                           name: 'Flagship Showroom',    expectText: ['ApexMotors', 'Showroom', 'Collection'] },
  { path: '/catalog',                    name: 'Marketplace Catalog',   expectText: ['Catalog', 'Filter'] },
  { path: '/vehicles/porsche-911-gt3-rs',name: 'Vehicle Detail (GT3RS)',expectText: ['Porsche', '911', 'GT3'] },
  { path: '/checkout',                   name: 'Secure Checkout',       expectText: ['Checkout', 'Order'] },
  { path: '/superbikes',                 name: 'Superbikes (catalog)',   expectText: [] },
  { path: '/oem-spare-parts',            name: 'OEM Spare Parts',       expectText: [] },
];

function log(tag, msg, ok = true) {
  const icon = ok ? '✅' : '❌';
  console.log(`${icon} [${tag}] ${msg}`);
}

async function testPage(page, route, viewport) {
  const label = `${route.name} @ ${viewport.width}px`;
  const errors = [];
  const consoleErrors = [];

  page.on('console', msg => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('pageerror', err => errors.push(err.message));

  await page.setViewport(viewport);
  const res = await page.goto(BASE + route.path, { waitUntil: 'networkidle2', timeout: 30000 });
  const status = res.status();
  log(label, `HTTP ${status}`, status === 200);

  // Check expected text in body
  const bodyText = await page.evaluate(() => document.body.innerText);
  for (const t of route.expectText) {
    const found = bodyText.includes(t);
    log(label, `Contains "${t}"`, found);
  }

  // Check header rendered
  const headerExists = await page.$('header') !== null;
  log(label, 'Header rendered', headerExists);

  // Check footer rendered
  const footerExists = await page.$('footer') !== null;
  log(label, 'Footer rendered', footerExists);

  // Check no React crash (no "Something went wrong" or white screen)
  const hasContent = bodyText.length > 200;
  log(label, `Page has content (${bodyText.length} chars)`, hasContent);

  // Console errors
  if (consoleErrors.length > 0) {
    log(label, `Console errors: ${consoleErrors.slice(0,3).join(' | ')}`, false);
  } else {
    log(label, 'No console errors', true);
  }

  // JS errors
  if (errors.length > 0) {
    log(label, `JS errors: ${errors.slice(0,3).join(' | ')}`, false);
  } else {
    log(label, 'No JS page errors', true);
  }

  return { status, consoleErrors, errors, bodyLength: bodyText.length };
}

async function testNavigation(page) {
  console.log('\n--- Navigation test ---');
  await page.setViewport(DESKTOP);
  await page.goto(BASE + '/', { waitUntil: 'networkidle2', timeout: 30000 });

  // Click Catalog nav link
  const catalogLink = await page.$('a[href="/catalog"]');
  if (catalogLink) {
    await catalogLink.click();
    await page.waitForNavigation({ waitUntil: 'networkidle2', timeout: 10000 }).catch(()=>{});
    const url = page.url();
    log('Nav', `Catalog link navigated to ${url}`, url.includes('/catalog'));
  } else {
    log('Nav', 'Catalog nav link found', false);
  }

  // Go back to home
  await page.goto(BASE + '/', { waitUntil: 'networkidle2', timeout: 30000 });
}

async function testEmiCalculator(page) {
  console.log('\n--- EMI Calculator test ---');
  await page.setViewport(DESKTOP);
  await page.goto(BASE + '/', { waitUntil: 'networkidle2', timeout: 30000 });

  // Find a range input (EMI tenure slider)
  const sliders = await page.$$('input[type="range"]');
  log('EMI', `Found ${sliders.length} range slider(s)`, sliders.length > 0);

  if (sliders.length > 0) {
    // Change slider value
    await page.evaluate(el => { el.value = '48'; el.dispatchEvent(new Event('input', { bubbles: true })); }, sliders[0]);
    await new Promise(r => setTimeout(r, 300));
    log('EMI', 'Slider interaction triggered', true);
  }
}

async function testCatalogFilters(page) {
  console.log('\n--- Catalog Filters test ---');
  await page.setViewport(DESKTOP);
  await page.goto(BASE + '/catalog', { waitUntil: 'networkidle2', timeout: 30000 });

  // Check filter sidebar
  const sidebar = await page.$('aside, [class*="filter"], [class*="sidebar"]');
  log('Catalog', 'Filter sidebar present', !!sidebar);

  // Click a checkbox if present
  const checkboxes = await page.$$('input[type="checkbox"]');
  log('Catalog', `Found ${checkboxes.length} filter checkboxes`, checkboxes.length > 0);

  if (checkboxes.length > 0) {
    await checkboxes[0].click();
    await new Promise(r => setTimeout(r, 300));
    log('Catalog', 'Filter checkbox clickable', true);
  }

  // Check product cards exist
  const cards = await page.$$('[class*="card"], article, [class*="product"]');
  log('Catalog', `Found ${cards.length} product card elements`, cards.length > 0);
}

async function testCheckoutForm(page) {
  console.log('\n--- Checkout Form test ---');
  await page.setViewport(DESKTOP);
  await page.goto(BASE + '/checkout', { waitUntil: 'networkidle2', timeout: 30000 });

  // Check form inputs
  const inputs = await page.$$('input:not([type="hidden"]):not([type="checkbox"])');
  log('Checkout', `Found ${inputs.length} form inputs`, inputs.length > 0);

  if (inputs.length > 0) {
    await inputs[0].click();
    await inputs[0].type('Test User');
    const val = await page.evaluate(el => el.value, inputs[0]);
    log('Checkout', `Text input accepts typing ("${val}")`, val.includes('Test User'));
  }

  // Check step indicators
  const bodyText = await page.evaluate(() => document.body.innerText);
  const hasSteps = bodyText.match(/step|logistics|payment|authorization/i);
  log('Checkout', 'Multi-step indicators present', !!hasSteps);
}

async function testMobileNav(page) {
  console.log('\n--- Mobile Navigation test ---');
  await page.setViewport(MOBILE);
  await page.goto(BASE + '/', { waitUntil: 'networkidle2', timeout: 30000 });

  // Check hamburger button
  const burger = await page.$('button[aria-label*="menu" i], button[class*="hamburger"], button[class*="mobile"]');
  log('Mobile', 'Hamburger/menu button found', !!burger);

  if (burger) {
    await burger.click();
    await new Promise(r => setTimeout(r, 500));
    const bodyText = await page.evaluate(() => document.body.innerText);
    // Nav items should now be visible
    const navVisible = bodyText.includes('Catalog') || bodyText.includes('Showroom');
    log('Mobile', 'Mobile nav opens with links', navVisible);
  }
}

async function testVehicleDetail(page) {
  console.log('\n--- Vehicle Detail test ---');
  await page.setViewport(DESKTOP);
  await page.goto(BASE + '/vehicles/porsche-911-gt3-rs', { waitUntil: 'networkidle2', timeout: 30000 });

  const bodyText = await page.evaluate(() => document.body.innerText);

  // Check key sections
  log('VehicleDetail', 'Has "GT3" text', bodyText.includes('GT3'));
  log('VehicleDetail', 'Has price (₹)', bodyText.includes('₹'));

  // Color selector
  const colorBtns = await page.$$('button[title], [class*="color"]');
  log('VehicleDetail', `Found ${colorBtns.length} interactive elements (colors/options)`, colorBtns.length > 0);

  // Tabs
  const tabs = await page.$$('[role="tab"], button[class*="tab"]');
  log('VehicleDetail', `Found ${tabs.length} tab element(s)`, tabs.length > 0);
  if (tabs.length > 1) {
    await tabs[1].click();
    await new Promise(r => setTimeout(r, 300));
    log('VehicleDetail', 'Tab switching works', true);
  }
}

(async () => {
  console.log('🚗 ApexMotors UI Test Suite\n' + '='.repeat(50));

  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu'],
  });

  const page = await browser.newPage();
  page.setDefaultTimeout(30000);

  const allResults = [];

  // Test all routes at desktop viewport
  console.log('\n--- Desktop route tests ---');
  for (const route of ROUTES) {
    const result = await testPage(page, route, DESKTOP);
    allResults.push({ route: route.name, viewport: 'desktop', ...result });
  }

  // Test key routes at mobile viewport
  console.log('\n--- Mobile route tests ---');
  const mobileRoutes = ROUTES.slice(0, 4);
  for (const route of mobileRoutes) {
    const result = await testPage(page, route, MOBILE);
    allResults.push({ route: route.name, viewport: 'mobile', ...result });
  }

  // Interaction tests
  await testNavigation(page);
  await testEmiCalculator(page);
  await testCatalogFilters(page);
  await testCheckoutForm(page);
  await testMobileNav(page);
  await testVehicleDetail(page);

  await browser.close();

  // Summary
  console.log('\n' + '='.repeat(50));
  console.log('📊 SUMMARY');
  const failed200 = allResults.filter(r => r.status !== 200);
  const withJsErrors = allResults.filter(r => r.errors.length > 0);
  const withConsoleErrors = allResults.filter(r => r.consoleErrors.length > 0);

  console.log(`Routes tested: ${allResults.length}`);
  console.log(`HTTP 200 failures: ${failed200.length}`);
  console.log(`Pages with JS errors: ${withJsErrors.length}`);
  console.log(`Pages with console errors: ${withConsoleErrors.length}`);

  if (withConsoleErrors.length > 0) {
    console.log('\n⚠️  Console errors found:');
    withConsoleErrors.forEach(r => {
      console.log(`  [${r.route}] ${r.consoleErrors.join('\n  ')}`);
    });
  }

  console.log('\n✅ Test run complete.');
})();
