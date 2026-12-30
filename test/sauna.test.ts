import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { factApplies, getFactDefinition, ownerSetFact } from '../src/domain/facts.ts';
import type { Property } from '../src/domain/types.ts';
import { factCategory, factLabel } from '../src/i18n/facts.ts';
import type { Lang } from '../src/i18n/index.ts';
import { AnswerAgent } from '../src/requests/answers.ts';
import type { Store } from '../src/store.ts';

const agent = new AnswerAgent({ questionsFor: () => [] } as unknown as Store);

const property = (sauna?: boolean): Property => {
  const p = { id: 'prop_test', name: 'Test Stay', type: 'bnb', currency: 'EUR', facts: {}, units: [] } as unknown as Property;
  if (sauna !== undefined) ownerSetFact(p.facts, 'facilities.sauna', sauna);
  return p;
};

describe('sauna or hot tub fact', () => {
  it('is a property fact in the facilities category, only for stays', () => {
    const def = getFactDefinition('facilities.sauna');
    assert.ok(def);
    assert.equal(def.scope, 'property');
    assert.equal(def.type, 'boolean');
    assert.equal(def.critical, false);
    assert.equal(def.label, 'Sauna of hottub');
    assert.equal(factApplies(def, 'bnb'), true);
    assert.equal(factApplies(def, 'camper_rental'), false);
  });

  it('has a label and category in Dutch, English, German and French', () => {
    const langs: Lang[] = ['nl', 'en', 'de', 'fr'];
    const labels = langs.map((lang) => factLabel('facilities.sauna', lang));
    assert.equal(labels[0], 'Sauna of hottub');
    assert.equal(new Set(labels).size, 4);
    assert.ok(labels.slice(1).every((label) => label !== 'facilities.sauna' && !/sauna of hottub/i.test(label)));
    const categories = langs.map((lang) => factCategory('Voorzieningen', lang));
    assert.equal(categories[0], 'Voorzieningen');
    assert.equal(new Set(categories).size, 4);
    assert.ok(categories.slice(1).every((category) => category !== 'Voorzieningen'));
  });

  it('answers guests in four languages and never guesses when unconfirmed', () => {
    const questions: Record<Lang, string> = {
      nl: 'Is er een sauna of hottub?',
      en: 'Do you have a sauna or hot tub?',
      de: 'Gibt es eine Sauna oder einen Whirlpool?',
      fr: 'Y a-t-il un sauna ou un bain à remous ?',
    };
    for (const lang of ['nl', 'en', 'de', 'fr'] as Lang[]) {
      const result = agent.answer(property(true), questions[lang], { lang });
      assert.equal(result.answered, true, lang);
      assert.ok(result.sources.some((s) => s.key === 'facilities.sauna'), lang);
      assert.match(result.answer, new RegExp(factLabel('facilities.sauna', lang), 'i'));
      const unknown = agent.answer(property(), questions[lang], { lang });
      assert.equal(unknown.answered, false, lang);
      assert.equal(unknown.confidence, 'unknown', lang);
    }
  });
});
