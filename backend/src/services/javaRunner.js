// src/services/javaRunner.js

import fs from "fs/promises";
import path from "path";
import os from "os";
import { execFile, spawn } from "child_process";
import { promisify } from "util";
import crypto from "crypto";

const execFileAsync = promisify(execFile);


const runJavaCode = async (code) => {

    // ==========================================
    // Temporary directory
    // ==========================================

    const tempDir = path.join(
        os.tmpdir(),
        `veetcode - java - ${ crypto.randomUUID() } `
    );

    const sourceFile = path.join(
        tempDir,
        "Main.java"
    );


    try {

        // ==========================================
        // 1. Create temporary directory
        // ==========================================

        await fs.mkdir(tempDir, {
            recursive: true,
        });


        // ==========================================
        // 2. Write generated Java code
        // ==========================================

        await fs.writeFile(
            sourceFile,
            code,
            "utf8"
        );


        // ==========================================
        // 3. Compile Java
        // ==========================================

        try {

            await execFileAsync(
                "javac",
                [
                    sourceFile,
                ],
                {
                    timeout: 5000,
                }
            );

        } catch (error) {

            return {
                status: "compile_error",

                output: "",

                error:
                    error.stderr ||
                    error.stdout ||
                    error.message,

                executionTime: null,
            };
        }


        // ==========================================
        // 4. Start execution timer
        // ==========================================

        const startTime =
            process.hrtime.bigint();


        // ==========================================
        // 5. Run Java program
        // ==========================================

        const result =
            await new Promise(
                (resolve) => {

                    const child =
                        spawn(
                            "java",
                            [
                                "-cp",
                                tempDir,
                                "Main",
                            ],
                            {
                                windowsHide: true,
                            }
                        );


                    let stdout = "";

                    let stderr = "";

                    let finished = false;


                    // ==================================
                    // 2 second execution limit
                    // ==================================

                    const timer =
                        setTimeout(
                            () => {

                                if (finished) {
                                    return;
                                }

                                finished = true;

                                child.kill();

                                resolve({

                                    status: "timeout",

                                    output: "",

                                    error:
                                        "Time Limit Exceeded",

                                    executionTime: 2000,
                                });

                            },
                            2000
                        );


                    // ==================================
                    // stdout
                    // ==================================

                    child.stdout.on(
                        "data",
                        (data) => {

                            stdout +=
                                data.toString();

                        }
                    );


                    // ==================================
                    // stderr
                    // ==================================

                    child.stderr.on(
                        "data",
                        (data) => {

                            stderr +=
                                data.toString();

                        }
                    );


                    // ==================================
                    // Process error
                    // ==================================

                    child.on(
                        "error",
                        (error) => {

                            if (finished) {
                                return;
                            }

                            finished = true;

                            clearTimeout(timer);


                            const endTime =
                                process.hrtime.bigint();


                            const executionTime =
                                Number(
                                    endTime -
                                    startTime
                                ) / 1_000_000;


                            resolve({

                                status: "error",

                                output:
                                    stdout.trim(),

                                error:
                                    error.message,

                                executionTime:
                                    Number(
                                        executionTime.toFixed(2)
                                    ),
                            });

                        }
                    );


                    // ==================================
                    // Process finished
                    // ==================================

                    child.on(
                        "close",
                        (exitCode) => {

                            if (finished) {
                                return;
                            }

                            finished = true;

                            clearTimeout(timer);


                            const endTime =
                                process.hrtime.bigint();


                            const executionTime =
                                Number(
                                    endTime -
                                    startTime
                                ) / 1_000_000;


                            // ==========================
                            // Successful execution
                            // ==========================

                            if (exitCode === 0) {

                                resolve({

                                    status: "success",

                                    output:
                                        stdout.trim(),

                                    error:
                                        stderr.trim(),

                                    executionTime:
                                        Number(
                                            executionTime.toFixed(2)
                                        ),
                                });

                            }

                            // ==========================
                            // Runtime error
                            // ==========================

                            else {

                                resolve({

                                    status:
                                        "runtime_error",

                                    output:
                                        stdout.trim(),

                                    error:
                                        stderr.trim() ||
                                        `Process exited with code ${ exitCode } `,

                                    executionTime:
                                        Number(
                                            executionTime.toFixed(2)
                                        ),
                                });

                            }

                        }
                    );

                }
            );


        console.log(
            "Java execution result:",
            result
        );


        return result;


    } catch (error) {

        return {

            status: "compile_error",

            output:
                error.stdout?.trim() || "",

            error:
                error.stderr?.trim() ||
                error.message,

            executionTime: null,
        };

    }

    finally {

        // ==========================================
        // Cleanup temporary files
        // ==========================================

        try {

            await fs.rm(
                tempDir,
                {
                    recursive: true,
                    force: true,

                    maxRetries: 5,

                    retryDelay: 200,
                }
            );

        } catch (error) {

            console.log(
                "Cleanup warning:",
                error.message
            );
        }
    }
};


export default runJavaCode;