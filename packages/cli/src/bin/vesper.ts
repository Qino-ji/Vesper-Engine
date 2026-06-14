#!/usr/bin/env node
import { createCli } from "../index";

await createCli({
  argv: process.argv.slice(2)
});
