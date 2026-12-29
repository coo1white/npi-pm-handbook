// 三种浏览器（Chromium、Firefox、WebKit），每种一个电脑宽、一个手机宽，再加一个 360 宽的小手机。为什么这样配，见 README.md
import path from 'node:path'; import { defineConfig, devices } from '@playwright/test';
const URL = `http://127.0.0.1:${process.env.PORT || 4173}`, OUT = path.join(import.meta.dirname, 'out'), CI = !!process.env.CI, computer = { width: 1440, height: 900 };
// 假麦克风：Chromium 和 Firefox 自带，WebKit 没有
const chromeMic = { launchOptions: { args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'] } };
const foxMic = { launchOptions: { firefoxUserPrefs: { 'media.navigator.streams.fake': true, 'media.navigator.permission.disabled': true } } };
export default defineConfig({
  testDir: '.', outputDir: path.join(OUT, 'failed'), fullyParallel: true, forbidOnly: CI,
  // GitHub 给公开仓库的机器是 4 核。失败的再跑一次：第二次才过的，报告里单独列成 flaky，不会悄悄算过
  workers: 4, retries: 1, maxFailures: CI ? 60 : 0, timeout: 60_000, expect: { timeout: 10_000 },
  reporter: [['list'], ...(CI ? [['github']] : []), ['html', { outputFolder: path.join(OUT, 'report'), open: 'never' }]],
  use: { baseURL: URL, locale: 'en-US', screenshot: 'only-on-failure', trace: 'on-first-retry' },
  webServer: { command: 'node serve.mjs', url: `${URL}/`, reuseExistingServer: !CI },
  projects: [
    { name: 'chrome-computer', use: { ...devices['Desktop Chrome'], viewport: computer, ...chromeMic } },
    { name: 'firefox-computer', use: { ...devices['Desktop Firefox'], viewport: computer, ...foxMic } },
    { name: 'safari-computer', use: { ...devices['Desktop Safari'], viewport: computer } },
    { name: 'chrome-phone', use: { ...devices['Pixel 7'], ...chromeMic } },
    // 很多安卓手机只有 360 宽。只跑和宽窄有关的：菜单、首页、九章的图、修订中的页、案例目录、8D、每一页
    { name: 'chrome-small-phone', use: { ...devices['Pixel 7'], viewport: { width: 360, height: 740 }, screen: { width: 360, height: 740 } }, grep: /手机菜单|首页：|九章的图|修订中|8D：|每一页：/ },
    // Firefox 不能假装成手机（没有 isMobile），只把窗口收窄
    { name: 'firefox-phone', use: { ...devices['Desktop Firefox'], viewport: { width: 390, height: 844 }, ...foxMic } },
    // 用 Safari 的手机：大小和触摸屏直接写数
    { name: 'safari-phone', use: { ...devices['Desktop Safari'], viewport: { width: 390, height: 664 }, screen: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true } },
  ],
});
