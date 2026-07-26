import test from "node:test";
import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { readFile, writeFile, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const execFileAsync = promisify(execFile);
const modulePath = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../src/services/paymentService.js",
);

test("payment service loads Razorpay config from the backend .env file", async () => {
  const envPath = path.resolve(path.dirname(modulePath), "../../.env");
  const backup = await readFile(envPath, "utf8").catch(() => null);
  const nodeExecutable = process.execPath;

  try {
    await writeFile(
      envPath,
      "RAZORPAY_KEY_ID=rzp_test_xyz\nRAZORPAY_KEY_SECRET=secret_xyz\n",
      "utf8",
    );

    const moduleUrl = pathToFileURL(modulePath).href;
    const { stdout } = await execFileAsync(
      nodeExecutable,
      [
        "--input-type=module",
        "-e",
        `import(${JSON.stringify(moduleUrl)}).then((m) => { console.log(JSON.stringify({ configured: m.isRazorpayConfigured(), keyId: m.getRazorpayKeyId() })); });`,
      ],
      {
        cwd: path.resolve(path.dirname(modulePath), ".."),
      },
    );

    const result = JSON.parse(stdout.trim());
    assert.equal(result.configured, true);
    assert.equal(result.keyId, "rzp_test_xyz");
  } finally {
    if (backup === null) {
      await rm(envPath, { force: true });
    } else {
      await writeFile(envPath, backup, "utf8");
    }
  }
});
