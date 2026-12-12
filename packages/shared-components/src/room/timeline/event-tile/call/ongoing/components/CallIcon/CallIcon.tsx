/*
 * Copyright 2026 Element Creations Ltd.
 *
 * SPDX-License-Identifier: AGPL-3.0-only OR GPL-3.0-only OR LicenseRef-Element-Commercial
 * Please see LICENSE files in the repository root for full details.
 */

import React from "react";

import { CallType } from "../../../common";
import { Flex } from "../../../../../../../core/utils/Flex";
import styles from "./CallIcon.module.css";
import { Icon } from "../Icon/Icon";
import { useI18n } from "../../../../../../../core/i18n/i18nContext";

interface Props {
    /**
     * The type of call.
     */
    callType: CallType;
}

/**
 * Common call icon component that is used by ongoing call tiles.
 */
export function CallIcon(props: Props): React.ReactNode {
    const { translate: _t } = useI18n();
    const label =
        props.callType === CallType.Voice
            ? _t("timeline|call_tile|voice_call_title")
            : _t("timeline|call_tile|video_call_title");
    return (
        <Flex align="center" justify="center" className={styles.container}>
            <Icon
                classNames={styles.icon}
                callType={props.callType}
                height={20}
                width={20}
                role="img"
                aria-label={label}
            />
        </Flex>
    );
}
