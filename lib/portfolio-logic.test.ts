import test from 'node:test';
import assert from 'node:assert/strict';
import { PROJECTS } from '../data/portfolio';
import {
  calculateAutomationImpact,
  filterProjects,
  getNextWorkflowStep,
  validateContactForm,
} from './portfolio-logic';

test('filterProjects returns all projects when category is All', () => {
  const result = filterProjects(PROJECTS, 'All');
  assert.equal(result.length, 4);
});

test('filterProjects filters accurately by AI & ML, Full-Stack, and Productivity', () => {
  const aiProjects = filterProjects(PROJECTS, 'AI & ML');
  assert.deepEqual(
    aiProjects.map((p) => p.id),
    ['learnsense', 'roadsafe-ai']
  );

  const fullStack = filterProjects(PROJECTS, 'Full-Stack');
  assert.deepEqual(
    fullStack.map((p) => p.id),
    ['hotel-reservation']
  );

  const productivity = filterProjects(PROJECTS, 'Productivity');
  assert.deepEqual(
    productivity.map((p) => p.id),
    ['taskflow-pro']
  );
});

test('calculateAutomationImpact clamps bounds and assigns correct tiers', () => {
  const low = calculateAutomationImpact(5);
  assert.equal(low.weeklyTasks, 10);
  assert.equal(low.monthlyTasks, 43);
  assert.equal(low.recommendedTier, 'Starter Pipeline');
  assert.equal(low.estimatedMonthlyCostUsd, 29);

  const mid = calculateAutomationImpact(150);
  assert.equal(mid.weeklyTasks, 150);
  assert.equal(mid.monthlyTasks, 650);
  assert.equal(mid.hoursSavedPerMonth, 97.5);
  assert.equal(mid.recommendedTier, 'Growth Automation');
  assert.equal(mid.estimatedMonthlyCostUsd, 79);

  const high = calculateAutomationImpact(999);
  assert.equal(high.weeklyTasks, 500);
  assert.equal(high.recommendedTier, 'Autonomous Suite');
  assert.equal(high.estimatedMonthlyCostUsd, 149);
});

test('validateContactForm rejects empty or invalid inputs with clear messages', () => {
  const emptyResult = validateContactForm({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  assert.equal(emptyResult.isValid, false);
  assert.ok(emptyResult.errors.name);
  assert.ok(emptyResult.errors.email);
  assert.ok(emptyResult.errors.subject);
  assert.ok(emptyResult.errors.message);

  const badEmail = validateContactForm({
    name: 'Ananya',
    email: 'invalid-email',
    subject: 'Internship Inquiry',
    message: 'Would love to connect about an AI engineering role.',
  });
  assert.equal(badEmail.isValid, false);
  assert.ok(badEmail.errors.email);
  assert.equal(badEmail.errors.name, undefined);
});

test('validateContactForm accepts valid contact submissions', () => {
  const valid = validateContactForm({
    name: 'Rohan Mehta',
    email: 'rohan@example.com',
    subject: 'Summer AI/ML Internship',
    message: 'Hi Shivakumar, we reviewed LearnSense and would like to schedule a chat.',
  });
  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});

test('getNextWorkflowStep advances and loops cleanly', () => {
  assert.equal(getNextWorkflowStep(0, 4), 1);
  assert.equal(getNextWorkflowStep(3, 4), 0);
  assert.equal(getNextWorkflowStep(0, 0), 0);
});
