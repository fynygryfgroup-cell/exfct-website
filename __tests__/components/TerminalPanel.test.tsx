import React from 'react';
import { render, screen } from '@testing-library/react';
import TerminalPanel from '@/components/TerminalPanel';

describe('TerminalPanel', () => {
  it('renders the terminal header', () => {
    render(<TerminalPanel />);
    expect(screen.getByText('rtfct-interceptor — bash')).toBeInTheDocument();
  });

  it('renders the terminal command', () => {
    render(<TerminalPanel />);
    expect(screen.getByText('$ rtfct intercept --mode=active --policy=core-us')).toBeInTheDocument();
  });

  it('renders success indicators', () => {
    render(<TerminalPanel />);
    expect(screen.getByText(/Policy loaded: US_STATE_AI_HORIZONTAL_v2\.1/)).toBeInTheDocument();
    expect(screen.getByText(/Interceptor bound: 0\.0\.0\.0:9443/)).toBeInTheDocument();
    expect(screen.getByText(/VLT anchor: 1095-day \/ SHA3-256/)).toBeInTheDocument();
  });

  it('renders ALLOWED intercept logs', () => {
    render(<TerminalPanel />);
    expect(screen.getByText(/gpt-4o.*ALLOWED/)).toBeInTheDocument();
    expect(screen.getByText(/mistral-large.*ALLOWED/)).toBeInTheDocument();
  });

  it('renders BLOCKED intercept log', () => {
    render(<TerminalPanel />);
    expect(screen.getByText(/claude-3-opus.*BLOCKED/)).toBeInTheDocument();
  });

  it('renders block rule detail', () => {
    render(<TerminalPanel />);
    expect(screen.getByText(/TRAIGA.*disclosure required/)).toBeInTheDocument();
  });

  it('renders the interaction count', () => {
    render(<TerminalPanel />);
    expect(screen.getByText(/14,847 interactions logged today/)).toBeInTheDocument();
  });

  it('renders traffic light dots in the terminal header', () => {
    const { container } = render(<TerminalPanel />);
    const dots = container.querySelectorAll('.rounded-full');
    expect(dots.length).toBeGreaterThanOrEqual(3);
  });

  it('renders the cursor prompt', () => {
    const { container } = render(<TerminalPanel />);
    const promptSpan = container.querySelector('.text-\\[\\#e6ce7e\\]');
    expect(promptSpan).toBeInTheDocument();
    // There should be a blinking cursor element
    const cursor = container.querySelector('.animate-pulse');
    expect(cursor).toBeInTheDocument();
  });
});
