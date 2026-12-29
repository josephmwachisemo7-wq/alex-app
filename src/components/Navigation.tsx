import {BookOpen, HeartHandshake, Home, MessageSquareText, Settings} from 'lucide-react';
import {usePWAInstall} from '../lib/hooks';
import type {NavTab} from '../types';
import {PWAInstallButton} from './PWAInstallButton';

interface NavigationProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
}

const NAV_ITEMS: {id: NavTab; label: string; icon: typeof Home}[] = [
  {id: 'home', label: 'Home', icon: Home},
  {id: 'practice', label: 'Practice', icon: MessageSquareText},
  {id: 'compliments', label: 'Compliments', icon: HeartHandshake},
  {id: 'lessons', label: 'Lessons', icon: BookOpen},
  {id: 'settings', label: 'Settings', icon: Settings},
];

export function Navigation({activeTab, onSelectTab}: NavigationProps) {
  const {isInstallable, isInstalled, isIOS} = usePWAInstall();
  const hasInstallAction = !isInstalled && (isInstallable || isIOS);

  return (
    <>
      {/* Desktop Top Navigation — strict 3-zone contract */}
      <header className="hidden md:block sticky top-0 z-30 border-b border-[#DDE2DC] bg-[#F7F8F6]/90 backdrop-blur-md dark:border-[#2B332F] dark:bg-[#121614]/90">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
          <button
            type="button"
            onClick={() => onSelectTab('home')}
            className="font-display text-2xl font-medium tracking-tight text-[#1E2421] whitespace-nowrap shrink-0 cursor-pointer dark:text-[#EEF1EE]"
          >
            Alex
          </button>

          <nav aria-label="Primary navigation" className="flex items-center gap-7">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'text-[#2C5246] dark:text-[#84B2A2]'
                      : 'text-[#5A645F] hover:text-[#1E2421] dark:text-[#A5B0AA] dark:hover:text-[#EEF1EE]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-[#2C5246] dark:bg-[#84B2A2]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center shrink-0">
            {hasInstallAction ? (
              <PWAInstallButton compact />
            ) : (
              <button
                type="button"
                onClick={() => onSelectTab('practice')}
                className="inline-flex min-h-[40px] items-center justify-center rounded-xl bg-[#2C5246] px-4 text-xs font-medium text-white transition-colors hover:bg-[#224137] whitespace-nowrap shrink-0 cursor-pointer dark:bg-[#84B2A2] dark:text-[#121614] dark:hover:bg-[#9AC4B5]"
              >
                Start practice
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Compact Top Header (52px — keeps aggregate sticky height <= 15% viewport) */}
      <header className="md:hidden sticky top-0 z-30 border-b border-[#DDE2DC] bg-[#F7F8F6]/92 backdrop-blur-md pt-safe dark:border-[#2B332F] dark:bg-[#121614]/92">
        <div className="flex h-[52px] items-center justify-between gap-4 px-4">
          <button
            type="button"
            onClick={() => onSelectTab('home')}
            className="font-display text-xl font-medium tracking-tight text-[#1E2421] whitespace-nowrap shrink-0 dark:text-[#EEF1EE]"
          >
            Alex
          </button>
          <span className="text-sm font-medium text-[#5A645F] truncate dark:text-[#A5B0AA]">
            {NAV_ITEMS.find((i) => i.id === activeTab)?.label}
          </span>
          <div className="shrink-0">
            {hasInstallAction ? <PWAInstallButton compact /> : <div className="w-8" aria-hidden="true" />}
          </div>
        </div>
      </header>

      {/* Mobile Fixed Bottom Tab Bar */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed inset-x-0 bottom-0 z-40 border-t border-[#DDE2DC] bg-[#FFFFFF]/95 backdrop-blur-md pb-safe dark:border-[#2B332F] dark:bg-[#171C19]/95"
      >
        <div className="grid grid-cols-5 items-stretch h-[60px]">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex min-h-[44px] flex-col items-center justify-center gap-1 px-1 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#2C5246] dark:text-[#84B2A2]'
                    : 'text-[#626D67] hover:text-[#1E2421] dark:text-[#98A49E] dark:hover:text-[#EEF1EE]'
                }`}
              >
                <Icon className="h-[20px] w-[20px]" strokeWidth={isActive ? 2.2 : 1.75} aria-hidden="true" />
                <span className="text-[10px] font-medium leading-none tracking-tight whitespace-nowrap">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
