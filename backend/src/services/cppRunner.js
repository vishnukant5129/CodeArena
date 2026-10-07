import fs from "fs/promises";
import path from "path";
import os from "os";
import { execFile, spawn } from "child_process";
import { promisify } from "util";
import crypto from "crypto";

const execFileAsync = promisify(execFile);

const runCppCode = async (code) => {
    const tempDir = path.join(
        process.cwd(),
        "temp",
        `${crypto.randomUUID()}`
    );

    console.log("root dir:", process.cwd());
    console.log("temp dir:", tempDir);

    const sourceFile = path.join(
        tempDir,
        "main.cpp"
    );

    const executableFile = path.join(
        tempDir,
        "main.exe"
    );
    console.log(executableFile);

    try {
        // 1. Create temporary directory
        await fs.mkdir(tempDir, {
            recursive: true,
        });

        // 2. Write generated C++ code
        await fs.writeFile(
            sourceFile,
            code,
            "utf8"
        );

        // 3. Compile
        try {
            await execFileAsync(
                "g++",
                [
                    sourceFile,
                    "-O2",
                    "-std=c++17",
                    "-o",
                    executableFile,
                ],
                {
                    timeout: 5000,
                }
            );
        } catch (error) {
            return {
                status: "compile_error",
                output: "",
                error: error.stderr || error.message,
                executionTime: null,
            };
        }

        const startTime = process.hrtime.bigint();

        // 4. Run executable
        const result = await new Promise(
            (resolve) => {

                const child = spawn(
                    executableFile,
                    [],
                    {
                        windowsHide: true,
                    }
                );

                let stdout = "";
                let stderr = "";
                let finished = false;

                // 2 second execution limit
                const timer = setTimeout(() => {

                    if (finished) return;

                    finished = true;

                    child.kill();

                    resolve({
                        status: "timeout",
                        output: "",
                        error: "Time Limit Exceeded",
                        executionTime: 2000,
                    });

                }, 2000);

                // stdout
                child.stdout.on(
                    "data",
                    (data) => {
                        stdout += data.toString();
                    }
                );

                // stderr
                child.stderr.on(
                    "data",
                    (data) => {
                        stderr += data.toString();
                    }
                );

                // Process error
                child.on(
                    "error",
                    (error) => {

                        if (finished) return;

                        finished = true;

                        clearTimeout(timer);

                        const endTime = process.hrtime.bigint();

                        const executionTime =
                            Number(endTime - startTime) / 1_000_000;

                        resolve({
                            status: "error",
                            output: stdout.trim(),
                            error: error.message,
                            executionTime: Number(
                                executionTime.toFixed(2)
                            ),
                        });
                    }
                );

                // Process finished
                child.on(
                    "close",
                    (exitCode) => {

                        if (finished) return;

                        finished = true;

                        clearTimeout(timer);

                        // Calculate execution time
                        const endTime = process.hrtime.bigint();

                        const executionTime =
                            Number(endTime - startTime) / 1_000_000;

                        if (exitCode === 0) {

                            resolve({
                                status: "success",
                                output: stdout.trim(),
                                error: stderr.trim(),
                                executionTime: Number(
                                    executionTime.toFixed(2)
                                ),
                            });

                        } else {

                            resolve({
                                status: "runtime_error",
                                output: stdout.trim(),
                                error:
                                    stderr.trim() ||
                                    `Process exited with code ${exitCode}`,
                                executionTime: Number(
                                    executionTime.toFixed(2)
                                ),
                            });
                        }
                    }
                );
            }
        );

        console.log("C++ execution result:", result);

        return result;

    } catch (error) {

        return {
            status: "compile_error",
            output: error.stdout?.trim() || "",
            error:
                error.stderr?.trim() ||
                error.message,
        };

    }
    finally {

        // Cleanup temporary files
        try {

            await fs.rm(tempDir, {
                recursive: true,
                force: true,
                maxRetries: 5,
                retryDelay: 200,
            });

        } catch (error) {

            console.log(
                "Cleanup warning:",
                error.message
            );
        }
    }
};

export default runCppCode;