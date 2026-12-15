import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import ts from 'typescript';

const read = path => readFileSync(path, 'utf8');
test('home makes the service offer explicit before educational content', () => {
    const page = read('src/app/(site)/page.tsx');
    const styles = read('src/app/globals.css');
    const groups = read('src/content/serviceGroups.ts');
    assert.match(page, /<HeroHome [^>]*>[\s\S]*id="confianza"[\s\S]*id="servicios"[\s\S]*href=\{ROUTES.blog\}/);
    assert.match(page, /href=\{ROUTES.evaluar\}/);
    for (const serviceGroup of ['Aduanas', 'Carga y transporte', 'Consultoría e incidencias']) {
        assert.match(groups, new RegExp(`title: '${serviceGroup}'`));
    }
    for (const serviceSlug of [
        'agenciamiento-aduanas',
        'agencia-de-carga-internacional',
        'transporte-de-carga',
        'resguardo-aduanero',
        'consultoria-aduanera',
        'ajuste-de-valor-aduanero',
        'multas-aduaneras-sunat',
    ]) {
        assert.match(groups, new RegExp(`'${serviceSlug}'`));
    }
    assert.match(page, /href=\{ROUTES.blog\}/);
    assert.doesNotMatch(page, /items=\{comercioExteriorCategories\}/);
    assert.match(page, /<InlineAnalyticsPrompt/);
    assert.doesNotMatch(page, /home-route-line|home-route-node/);
    assert.match(page, /home_service_card/);
    assert.match(page, /function HomeServiceIcon/);
    assert.doesNotMatch(page, /[👤⚡📍🧾]/u);
    assert.doesNotMatch(styles, /home-route-line|home-route-node|@keyframes routeTrace/);
    assert.match(styles, /\.home-control-grid/);
    assert.match(styles, /prefers-reduced-motion: reduce/);
    assert.ok(page.indexOf('id="confianza"') < page.indexOf('id="servicios"'));
});
test('home keeps the responsive logistics image below the mobile actions', () => {
    const hero = read('src/components/sections/HeroHome.tsx');
    const header = read('src/components/layout/Header.tsx');
    const styles = read('src/app/globals.css');
    assert.match(hero, /Consult[a-z]+ por WhatsApp[\s\S]*Evaluar mi operación[\s\S]*<Image/);
    assert.match(hero, /sizes="[^"]*47vw, 100vw"/);
    assert.match(hero, /lg:grid-cols-/);
    assert.match(hero, /min-h-12 items-center justify-center/);
    assert.match(header, /min-h-11 min-w-11/);
    assert.match(hero, /text-emerald-300/);
    assert.match(styles, /@media \(pointer: coarse\)/);
    assert.match(styles, /@media \(hover: none\)/);
});
test('shared navigation stays accessible, touch-friendly, and motion-specific', () => {
    const header = read('src/components/layout/Header.tsx');
    const footer = read('src/components/layout/Footer.tsx');
    const whatsapp = read('src/components/tracking/WhatsAppLink.tsx');
    assert.match(header, /inert=\{!mobileMenuOpen\}/);
    assert.match(header, /aria-hidden=\{!mobileMenuOpen\}/);
    assert.match(header, /event\.key === 'Escape'/);
    assert.match(header, /menuButtonRef\.current\?\.focus\(\)/);
    assert.match(header, /ref=\{menuButtonRef\}/);
    assert.doesNotMatch(header, /transition-all/);
    assert.doesNotMatch(whatsapp, /transition-all/);
    assert.match(header, /className="flex min-h-11 items-center gap-2"/);
    assert.match(footer, /inline-flex min-h-11 items-center/);
    assert.match(whatsapp, /min-h-11/);
});
test('home visual system uses semantic color tokens with AA-safe action colors', () => {
    const page = read('src/app/(site)/page.tsx');
    const styles = read('src/app/globals.css');
    const whatsapp = read('src/components/tracking/WhatsAppLink.tsx');
    for (const token of [
        '--home-canvas',
        '--home-surface',
        '--home-ink',
        '--home-copy',
        '--home-muted',
        '--home-brand',
        '--home-brand-hover',
        '--home-border',
        '--action-whatsapp',
        '--action-whatsapp-hover',
    ]) {
        assert.match(styles, new RegExp(`${token}:`));
    }
    assert.match(page, /var\(--home-muted\)/);
    assert.doesNotMatch(page, /#647083|#657084/i);
    assert.match(whatsapp, /bg-\[var\(--action-whatsapp\)\]/);
    assert.match(whatsapp, /text-\[var\(--action-whatsapp\)\]/);
    assert.doesNotMatch(whatsapp, /#0f9f6e|#0c8c61/i);
});
test('home restores brand energy through purposeful color regions', () => {
    const page = read('src/app/(site)/page.tsx');
    const styles = read('src/app/globals.css');
    for (const token of [
        '--home-brand-soft',
        '--home-cyan',
        '--home-cyan-soft',
        '--home-mint',
        '--home-warm',
    ]) {
        assert.match(styles, new RegExp(`${token}:`));
    }
    for (const visualRole of ['home-services-field', 'home-control-grid', 'home-final-field']) {
        assert.match(page, new RegExp(visualRole));
        assert.ok(styles.includes('.' + visualRole));
    }
    const hero = read('src/components/sections/HeroHome.tsx');
    assert.match(hero, /bg-emerald-300/);
    assert.match(hero, /bg-\[#171634\]/);
});
test('each home specialty targets its own section and the directory covers all services exactly once', () => {
    const page = read('src/app/(site)/page.tsx');
    const hub = read('src/app/(site)/servicios/page.tsx');
    const groups = read('src/content/serviceGroups.ts');
    const services = read('src/content/services.ts');
    assert.match(page, /ROUTES\.servicios\.index\}\/\#\$\{group\.id\}/);
    assert.match(hub, /id=\{group\.id\}/);
    const ids = [...groups.matchAll(/id: '([^']+)'/g)].map(match => match[1]);
    assert.equal(new Set(ids).size, 3);
    const grouped = [...groups.matchAll(/slugs: \[([^\]]+)\]/g)].flatMap(match => [...match[1].matchAll(/'([^']+)'/g)].map(item => item[1]));
    const slugs = [...services.matchAll(/slug: '([^']+)'/g)].map(match => match[1]);
    assert.deepEqual(grouped.sort(), slugs.sort());
});
test('root metadata supports safe areas and browser chrome theming', () => {
    const layout = read('src/app/layout.tsx');
    assert.match(layout, /import type \{ Metadata, Viewport \} from 'next'/);
    assert.match(layout, /export const viewport: Viewport/);
    assert.match(layout, /viewportFit: 'cover'/);
    assert.match(layout, /themeColor: 'var\(--home-canvas\)'|themeColor: '#f3f0e7'/i);
});
test('about offers concrete next steps without nested link buttons or placeholder mission imagery', () => {
    const page = read('src/app/(site)/quienes-somos/page.tsx');
    assert.match(page, /id="como-trabajamos"/);
    assert.match(page, /href="#como-trabajamos"/);
    assert.doesNotMatch(page, /<Button/);
    assert.doesNotMatch(page, /<SplitFeature\s+title="Nuestra Misión"/);
});
test('contact explains the email reply and provides autocomplete and message help', () => {
    const form = read('src/components/forms/ContactoForm.tsx');
    assert.match(form, /autoComplete="name"/);
    assert.match(form, /autoComplete="email"/);
    assert.match(form, /aria-describedby="mensaje-ayuda"/);
    assert.match(form, /id="mensaje-ayuda"/);
    assert.match(form, /successMessage=.*correo/);
    const page = read('src/app/(site)/contacto/page.tsx');
    assert.match(page, /id="contacto-form" className="scroll-mt-/);
    assert.match(page, /faqs.map/);
});
test('institutional pages do not interrupt reading or form entry with a timed popup', async () => {
    const code = ts.transpile(read('src/components/layout/contactNudgeRules.ts'), {module: ts.ModuleKind.ESNext});
    const { shouldEnableContactNudge } = await import(`data:text/javascript;base64,${Buffer.from(code).toString('base64')}`);
    for (const path of ['/', '/contacto', '/contacto/', '/quienes-somos', '/quienes-somos/']) {
        assert.equal(shouldEnableContactNudge(path), false, path);
    }
    assert.equal(shouldEnableContactNudge('/servicios/'), false, 'Service pages keep the offer visible');
    assert.equal(shouldEnableContactNudge('/blog/'), true, 'Educational pages can keep the contextual nudge');
});
