import test from 'node:test';
import assert from 'node:assert/strict';
import LocalResourceRepository from '../src/infrastructure/storage/LocalResourceRepository.js';
import ResourceService from '../src/domain/resource/ResourceService.js';
import ResourceValidator from '../src/domain/resource/ResourceValidator.js';

const resource = (overrides = {}) => ({
  id: 'resource-1',
  type: 'text',
  title: 'Note',
  value: 'Useful content',
  note: '',
  pinned: false,
  x: 24,
  y: 48,
  ...overrides,
});

test('validator rejects unsupported resource types and malformed fields', () => {
  const validator = new ResourceValidator();
  assert.throws(() => validator.normalizeDraft({ ...resource(), type: 'script' }), /Unsupported/);
  assert.throws(() => validator.normalizeDraft({ ...resource(), value: null }), /value/);
});

test('service creates validated resources without changing their identity or position', () => {
  const service = new ResourceService();
  assert.deepEqual(service.create(resource()), resource());
  assert.throws(() => service.create(resource({ id: '' })), /id is required/);
  assert.throws(() => service.create(resource({ x: Number.NaN })), /finite coordinates/);
});

test('service updates only the target resource and preserves its layout metadata', () => {
  const service = new ResourceService();
  const first = resource();
  const second = resource({ id: 'resource-2', title: 'Keep me', x: 90 });
  const updated = service.update([first, second], first.id, {
    type: 'text', title: 'Updated', value: 'New content', note: 'memo', pinned: true,
  });

  assert.deepEqual(updated[0], { ...first, title: 'Updated', value: 'New content', note: 'memo', pinned: true });
  assert.equal(updated[1], second);
});

test('service filters case-insensitively and orders pinned resources first', () => {
  const service = new ResourceService();
  const items = [resource(), resource({ id: 'pinned', title: 'Pinned', pinned: true })];
  assert.deepEqual(service.filter(items, { query: 'NOTE' }), [items[0]]);
  assert.deepEqual(service.filter(items).map(({ id }) => id), ['pinned', 'resource-1']);
  assert.deepEqual(service.countByType([items[0], resource({ id: 'link-1', type: 'link' })]), {
    all: 2, link: 1, text: 1, color: 0,
  });
});

test('repository safely loads and saves the existing local storage format', () => {
  const values = new Map();
  const storage = {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  };
  const repository = new LocalResourceRepository(storage);
  const state = { items: [resource()], dark: true };

  assert.equal(repository.load(), null);
  assert.equal(repository.save(state), true);
  assert.deepEqual(repository.load(), state);
});

test('repository tolerates unavailable browser storage', () => {
  const repository = new LocalResourceRepository(null);
  assert.equal(repository.load(), null);
  assert.equal(repository.save({ items: [] }), false);
});

test('repository treats corrupt JSON and storage failures as recoverable', () => {
  const corruptStorage = { getItem: () => '{broken', setItem: () => { throw new Error('quota'); } };
  const repository = new LocalResourceRepository(corruptStorage);
  assert.equal(repository.load(), null);
  assert.equal(repository.save({ items: [] }), false);
});
