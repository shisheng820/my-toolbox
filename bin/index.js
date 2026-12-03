#!/usr/bin/env node
import { Command } from 'commander';
import { createRequire } from 'node:module';

import runSpeedTest from '../commands/speedtest.js';

const { version } = createRequire(import.meta.url)('../package.json');

const program = new Command();

program
  .name('mybox')
  .description('我的个人极客工具箱')
  .version(version);

program
  .command('speedtest')
  .alias('st')
  .description('使用腾讯王者荣耀 CDN 进行网络测速')
  .option('-t, --time <number>', '测试持续时间(秒)', '15')
  .action((options) => {
    return runSpeedTest(options.time);
  });

program.parse(process.argv);
