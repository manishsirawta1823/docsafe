'use client';

import { Button, IconButton, ButtonGroup } from '@/components/ui/Button';
import {
  HeartIcon,
  StarIcon,
  PlayIcon,
  CheckIcon,
  PlusIcon,
  ArrowRightIcon,
} from '@heroicons/react/24/solid';
import { useState } from 'react';

export default function ButtonShowcase() {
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
          <h1 className="text-6xl font-bold bg-linear-to-r from-emerald-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">
            Circular Ripple Buttons
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed">
            Modern buttons with smooth circular expanding animations. Fully
            customizable with 7 color variants.
          </p>
        </div>

        {/* All Color Variants */}
        <Section title="🎨 Color Variants" subtitle="7 beautiful color options">
          <div className="flex flex-wrap gap-4">
            <Button variant="emerald" size="lg">
              Emerald
            </Button>
            <Button variant="indigo" size="lg">
              Indigo
            </Button>
            <Button variant="rose" size="lg">
              Rose
            </Button>
            <Button variant="purple" size="lg">
              Purple
            </Button>
            <Button variant="cyan" size="lg">
              Cyan
            </Button>
            <Button variant="amber" size="lg">
              Amber
            </Button>
            <Button variant="slate" size="lg">
              Slate
            </Button>
          </div>
        </Section>

        {/* Sizes */}
        <Section
          title="📏 Sizes"
          subtitle="4 different sizes to fit your needs"
        >
          <div className="flex flex-wrap items-center gap-4">
            <Button variant="emerald" size="sm">
              Small
            </Button>
            <Button variant="emerald" size="md">
              Medium
            </Button>
            <Button variant="emerald" size="lg">
              Large
            </Button>
            <Button variant="emerald" size="xl">
              Extra Large
            </Button>
          </div>
        </Section>

        {/* With Icons */}
        <Section title="✨ With Icons" subtitle="Left and right icon support">
          <div className="flex flex-wrap gap-4">
            <Button
              variant="indigo"
              size="lg"
              leftIcon={<PlayIcon className="w-5 h-5" />}
            >
              Play Video
            </Button>
            <Button
              variant="rose"
              size="lg"
              leftIcon={<HeartIcon className="w-5 h-5" />}
            >
              Like This
            </Button>
            <Button
              variant="purple"
              size="lg"
              rightIcon={<ArrowRightIcon className="w-5 h-5" />}
            >
              Continue
            </Button>
            <Button
              variant="cyan"
              size="lg"
              leftIcon={<StarIcon className="w-5 h-5" />}
              rightIcon={<ArrowRightIcon className="w-5 h-5" />}
            >
              Get Started
            </Button>
          </div>
        </Section>

        {/* Loading States */}
        <Section title="⏳ Loading States" subtitle="Built-in loading spinner">
          <div className="flex flex-wrap gap-4">
            <Button variant="emerald" size="lg" isLoading>
              Loading
            </Button>
            <Button variant="indigo" size="lg" isLoading>
              Processing
            </Button>
            <Button
              variant="rose"
              size="lg"
              isLoading={isLoading}
              onClick={handleAsyncAction}
            >
              {isLoading ? 'Loading...' : 'Click to Load'}
            </Button>
          </div>
        </Section>

        {/* Disabled States */}
        <Section title="🚫 Disabled States" subtitle="Inactive button states">
          <div className="flex flex-wrap gap-4">
            <Button variant="emerald" size="lg" disabled>
              Disabled
            </Button>
            <Button variant="indigo" size="lg" disabled>
              Not Available
            </Button>
            <Button variant="rose" size="lg" disabled>
              Coming Soon
            </Button>
          </div>
        </Section>

        {/* Full Width */}
        <Section title="📐 Full Width" subtitle="Responsive full-width buttons">
          <div className="space-y-4 max-w-lg">
            <Button variant="emerald" size="lg" fullWidth>
              Sign Up Now
            </Button>
            <Button
              variant="indigo"
              size="lg"
              fullWidth
              leftIcon={<PlayIcon className="w-5 h-5" />}
            >
              Watch Tutorial
            </Button>
            <Button
              variant="purple"
              size="lg"
              fullWidth
              rightIcon={<ArrowRightIcon className="w-5 h-5" />}
            >
              Continue to Dashboard
            </Button>
          </div>
        </Section>

        {/* Icon Buttons */}
        <Section
          title="🔘 Icon Only Buttons"
          subtitle="Compact circular icon buttons"
        >
          <div className="flex flex-wrap gap-4 items-center">
            <IconButton
              icon={<HeartIcon className="w-5 h-5" />}
              variant="rose"
              size="sm"
            />
            <IconButton
              icon={<StarIcon className="w-5 h-5" />}
              variant="amber"
              size="md"
            />
            <IconButton
              icon={<CheckIcon className="w-6 h-6" />}
              variant="emerald"
              size="lg"
            />
            <IconButton
              icon={<PlusIcon className="w-5 h-5" />}
              variant="indigo"
              size="md"
            />
          </div>
        </Section>

        {/* Button Groups */}
        <Section title="🔗 Button Groups" subtitle="Connected button sets">
          <div className="space-y-6">
            <ButtonGroup>
              <Button variant="emerald" size="md">
                Overview
              </Button>
              <Button variant="emerald" size="md">
                Analytics
              </Button>
              <Button variant="emerald" size="md">
                Reports
              </Button>
            </ButtonGroup>

            <ButtonGroup>
              <Button variant="indigo" size="sm">
                Day
              </Button>
              <Button variant="indigo" size="sm">
                Week
              </Button>
              <Button variant="indigo" size="sm">
                Month
              </Button>
              <Button variant="indigo" size="sm">
                Year
              </Button>
            </ButtonGroup>
          </div>
        </Section>

        {/* Interactive Demo */}
        <Section
          title="🎯 Interactive Demo"
          subtitle="Try hovering over these buttons"
        >
          <div className="bg-linear-to-br from-emerald-50 to-cyan-50 dark:from-slate-800 dark:to-slate-900 rounded-3xl p-12 space-y-8 border border-emerald-100 dark:border-slate-700">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Button
                variant="emerald"
                size="lg"
                leftIcon={<PlayIcon className="w-5 h-5" />}
              >
                Watch Demo
              </Button>

              <Button
                variant="indigo"
                size="lg"
                leftIcon={<StarIcon className="w-5 h-5" />}
              >
                Add Favorite
              </Button>

              <Button
                variant="purple"
                size="lg"
                rightIcon={<ArrowRightIcon className="w-5 h-5" />}
              >
                Get Started
              </Button>
            </div>

            <div className="flex flex-wrap gap-4 justify-center">
              <IconButton
                icon={<HeartIcon className="w-6 h-6" />}
                variant="rose"
                size="lg"
              />
              <IconButton
                icon={<StarIcon className="w-6 h-6" />}
                variant="amber"
                size="lg"
              />
              <IconButton
                icon={<CheckIcon className="w-6 h-6" />}
                variant="emerald"
                size="lg"
              />
              <IconButton
                icon={<PlusIcon className="w-6 h-6" />}
                variant="cyan"
                size="lg"
              />
            </div>
          </div>
        </Section>

        {/* Usage Example */}
        <Section title="💻 Code Example" subtitle="How to use these buttons">
          <div className="bg-slate-900 rounded-2xl p-6 overflow-x-auto">
            <pre className="text-emerald-400 text-sm">
              <code>{`import { Button, IconButton } from '@/components/ui/Button';

// Basic button
<Button variant="emerald" size="lg">
  Click Me
</Button>

// With icons
<Button 
  variant="indigo" 
  size="lg"
  leftIcon={<Icon />}
  rightIcon={<Icon />}
>
  Get Started
</Button>

// Icon only
<IconButton 
  icon={<HeartIcon />} 
  variant="rose" 
  size="lg"
/>

// Loading state
<Button variant="purple" size="lg" isLoading>
  Processing
</Button>

// Full width
<Button variant="cyan" size="lg" fullWidth>
  Sign Up
</Button>`}</code>
            </pre>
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
