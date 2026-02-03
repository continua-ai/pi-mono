#!/usr/bin/env node

process.env.PI_APP_NAME_OVERRIDE = "tinny-pi";
process.env.PI_CONFIG_DIR_OVERRIDE = ".pi";

const run = async () => {
	await import("../cli.js");
};

void run();
