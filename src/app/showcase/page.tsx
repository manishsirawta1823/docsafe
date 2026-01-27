'use client';

import { Button, IconButton, ButtonGroup } from '@/components/ui/Button';
import {
  ArrowRightIcon,
  HeartIcon,
  StarIcon,
  ArrowDownTrayIcon,
  PlayIcon,
  PlusIcon,
  CheckIcon,
} from '@heroicons/react/24/solid';
import { useState } from 'react';

/* ========================
   BUTTON SHOWCASE PAGE
   Premium UI Components Demo
   ======================== */

export default function ShowcasePage() {
  const [isLoading, setIsLoading] = useState(false);

  const handleAsyncAction = async () => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 py-20 px-6">
      <div className="max-w-7xl mx-auto space-y-20">
        {/* Header */}
        <div className="text-center space-y-6">
          <h1 className="text-6xl font-bold bg-linear-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            Ultra Premium Buttons
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed">
            Next-generation button components with butter-smooth animations,
            modern gradients, and stunning visual effects
          </p>
        </div>

        {/* Primary Buttons */}
        <Section
          title="🎯 Primary Actions"
          subtitle="Beautiful gradients with smooth hover effects"
        >
          <div className="flex flex-wrap gap-4">
            <Button variant="primary" size="sm">
              Small
            </Button>
            <Button variant="primary" size="md">
              Medium
            </Button>
            <Button variant="primary" size="lg">
              Large
            </Button>
            <Button variant="primary" size="xl">
              Extra Large
            </Button>
          </div>
        </Section>

        {/* Secondary Buttons */}
        <Section
          title="💖 Secondary Actions"
          subtitle="Rose gradient alternatives"
        >
          <div className="flex flex-wrap gap-4">
            <Button variant="secondary" size="md">
              Secondary
            </Button>
            <Button
              variant="secondary"
              size="md"
              leftIcon={<HeartIcon className="w-5 h-5" />}
            >
              With Icon
            </Button>
            <Button
              variant="secondary"
              size="lg"
              rightIcon={<ArrowRightIcon className="w-5 h-5" />}
            >
              Continue
            </Button>
          </div>
        </Section>

        {/* Special Effects */}
        <Section
          title="✨ Special Effects"
          subtitle="Stunning gradient and glow animations"
        >
          <div className="flex flex-wrap gap-4">
            <Button variant="accent" size="lg">
              Accent Gradient
            </Button>
            <Button variant="gradient" size="lg">
              Flowing Rainbow
            </Button>
            <Button variant="glow" size="lg">
              Glowing Effect
            </Button>
            <Button
              variant="gradient"
              size="lg"
              leftIcon={<PlayIcon className="w-5 h-5" />}
            >
              Watch Demo
            </Button>
          </div>
        </Section>

        {/* Outline & Ghost */}
        <Section
          title="⚡ Outline & Minimal"
          subtitle="Subtle and elegant designs"
        >
          <div className="flex flex-wrap gap-4">
            <Button variant="outline" size="md">
              Outline Style
            </Button>
            <Button
              variant="outline"
              size="lg"
              leftIcon={<StarIcon className="w-5 h-5" />}
            >
              Favorite
            </Button>
            <Button variant="ghost" size="md">
              Ghost Button
            </Button>
            <Button variant="minimal" size="lg">
              Minimal Design
            </Button>
            <Button
              variant="ghost"
              size="md"
              rightIcon={<ArrowDownTrayIcon className="w-5 h-5" />}
            >
              Download
            </Button>
          </div>
        </Section>

        {/* Loading States */}
        <Section title="⏳ Loading States" subtitle="Smooth spinner animations">
          <div className="flex flex-wrap gap-4">
            <Button variant="primary" size="md" isLoading>
              Loading
            </Button>
            <Button variant="secondary" size="lg" isLoading>
              Processing
            </Button>
            <Button
              variant="accent"
              size="lg"
              isLoading={isLoading}
              onClick={handleAsyncAction}
            >
              {isLoading ? 'Loading...' : 'Click to Load'}
            </Button>
          </div>
        </Section>

        {/* Disabled States */}
        <Section title="🚫 Disabled States" subtitle="Inactive states">
          <div className="flex flex-wrap gap-4">
            <Button variant="primary" size="md" disabled>
              Disabled Primary
            </Button>
            <Button variant="secondary" size="md" disabled>
              Disabled Secondary
            </Button>
            <Button variant="outline" size="md" disabled>
              Disabled Outline
            </Button>
          </div>
        </Section>

        {/* Full Width */}
        <Section title="📏 Full Width" subtitle="Responsive full-width buttons">
          <div className="space-y-4 max-w-lg">
            <Button variant="primary" size="lg" fullWidth>
              Get Started Now
            </Button>
            <Button
              variant="gradient"
              size="lg"
              fullWidth
              rightIcon={<ArrowRightIcon className="w-6 h-6" />}
            >
              Continue to Dashboard
            </Button>
            <Button variant="minimal" size="lg" fullWidth>
              Learn More
            </Button>
          </div>
        </Section>

        {/* Icon Buttons */}
        <Section
          title="📍 Icon Buttons"
          subtitle="Smooth icon-only interactions"
        >
          <div className="flex flex-wrap gap-4 items-center">
            <IconButton
              icon={<HeartIcon className="w-5 h-5" />}
              variant="primary"
              size="sm"
            />
            <IconButton
              icon={<StarIcon className="w-5 h-5" />}
              variant="secondary"
              size="md"
            />
            <IconButton
              icon={<CheckIcon className="w-6 h-6" />}
              variant="accent"
              size="lg"
            />
            <IconButton
              icon={<PlusIcon className="w-5 h-5" />}
              variant="ghost"
              size="md"
            />
          </div>
        </Section>

        {/* Button Groups */}
        <Section title="📊 Button Groups" subtitle="Connected sets of actions">
          <div className="space-y-6">
            <ButtonGroup>
              <Button variant="ghost" size="md">
                Overview
              </Button>
              <Button variant="ghost" size="md">
                Analytics
              </Button>
              <Button variant="ghost" size="md">
                Reports
              </Button>
            </ButtonGroup>

            <ButtonGroup>
              <Button variant="ghost" size="sm">
                Day
              </Button>
              <Button variant="ghost" size="sm">
                Week
              </Button>
              <Button variant="ghost" size="sm">
                Month
              </Button>
              <Button variant="ghost" size="sm">
                Year
              </Button>
            </ButtonGroup>
          </div>
        </Section>

        {/* Interactive Demo */}
        <Section
          title="\ud83c\udf89 Interactive Showcase"
          subtitle="Experience the smooth animations"
        >
          <div className="bg-linear-to-br from-indigo-50 to-purple-50 dark:from-slate-800 dark:to-slate-900 rounded-3xl p-12 space-y-8 border border-indigo-100 dark:border-slate-700">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Button
                variant="primary"
                size="lg"
                leftIcon={<PlayIcon className="w-5 h-5" />}
              >
                Watch Tutorial
              </Button>

              <Button
                variant="glow"
                size="lg"
                leftIcon={<ArrowDownTrayIcon className="w-5 h-5" />}
              >
                Download App
              </Button>

              <Button
                variant="accent"
                size="lg"
                rightIcon={<StarIcon className="w-5 h-5" />}
              >
                Add Favorite
              </Button>
            </div>

            <div className="flex flex-wrap gap-4 justify-center">
              <IconButton
                icon={<HeartIcon className="w-6 h-6" />}
                variant="primary"
                size="lg"
              />
              <IconButton
                icon={<StarIcon className="w-6 h-6" />}
                variant="secondary"
                size="lg"
              />
              <IconButton
                icon={<CheckIcon className="w-6 h-6" />}
                variant="accent"
                size="lg"
              />
              <IconButton
                icon={<PlusIcon className="w-6 h-6" />}
                variant="ghost"
                size="lg"
              />
            </div>
          </div>
        </Section>
      </div>
    </div>
  );
}

function Section({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
          {title}
        </h2>
        <p className="text-lg text-slate-600 dark:text-slate-400">{subtitle}</p>
      </div>
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-xl">
        {children}
      </div>
    </section>
  );
}
