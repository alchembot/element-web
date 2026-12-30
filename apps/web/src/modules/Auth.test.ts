/*
Copyright 2025 New Vector Ltd.

SPDX-License-Identifier: AGPL-3.0-only OR GPL-3.0-only OR LicenseRef-Element-Commercial
Please see LICENSE files in the repository root for full details.
*/

// @vitest-environment happy-dom

import { describe, it, expect, vi } from "vitest";

import defaultDispatcher from "../dispatcher/dispatcher.ts";
import { Action } from "../dispatcher/actions.ts";
import * as createMatrixClientModule from "../utils/createMatrixClient";
import { overwriteAccountAuth } from "./Auth.ts";

describe("overwriteAccountAuth", () => {
    it("should call overwrite login with accountInfo", async () => {
        const spy = vi.spyOn(defaultDispatcher, "dispatch");

        const accountInfo = {
            userId: "@user:server.com",
            deviceId: "DEVICEID",
            accessToken: "TOKEN",
            homeserverUrl: "https://server.com",
        };
        const prom = overwriteAccountAuth(accountInfo);
        expect(spy).toHaveBeenCalledWith(
            {
                action: "overwrite_login",
                credentials: expect.objectContaining(accountInfo),
            },
            true,
        );

        // overwriteAccountAuth only settles once the new login has completed
        defaultDispatcher.dispatch({ action: Action.OnLoggedIn });
        await prom;
    });

    it("should log in once the app has loaded if called before that", async () => {
        const createClient = vi.spyOn(createMatrixClientModule, "createClientWithCreds").mockImplementation(() => {
            throw new Error("the login got this far");
        });

        // The handler for the login is registered when Lifecycle is first imported, which has not happened yet
        overwriteAccountAuth({
            userId: "@early:server.com",
            deviceId: "DEVICEID",
            accessToken: "TOKEN",
            homeserverUrl: "https://server.com",
        }).catch(() => {});

        const Lifecycle = await import("../Lifecycle.ts");
        await Lifecycle.loadSession();

        await vi.waitFor(() =>
            expect(createClient).toHaveBeenCalledWith(
                expect.objectContaining({ userId: "@early:server.com" }),
                undefined,
            ),
        );
    });
});
