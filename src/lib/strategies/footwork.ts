import type { CameraKeyframe, CameraPatternStrategy, PatternContext } from '@/types';

/**
 * 足元・ステップフォーカス (footwork)
 *
 * ダンスのステップワークや靴の動き、床面エフェクトを強調する低空近接カメラ。
 * 注視点（target.y）を足元近く（Y: 1.5〜2.5前後）に下げ、
 * 斜め上方から見下ろしながら左右へ緩やかに流れる動きを付けます。
 */
export const footworkStrategy: CameraPatternStrategy = {
    id: 'footwork',
    name: '足元ステップ',
    category: 'angle',
    baseWeight: 8,

    createStartKeyframe(ctx: PatternContext): CameraKeyframe {
        const { target, baseDistance, baseFov, params, intensity } = ctx;

        // 注視点をモデルの足元（地面スレスレ〜足首付近: Y 1.5〜2.5）へ大幅に下げる
        // ctx.target.y は通常目線・上半身（約12〜15）なので、約 0.15倍で足元になります
        const footTargetY = Math.max(1.5, target.y * 0.16);

        // カメラ距離（近接ショット: 基本距離の約 38%）
        const distance = Math.max(13, baseDistance * 0.38);

        // 左右の振り幅（params.panDir と intensity に連動）
        const swayX = 1.8 * (params.panDir || 1) * intensity;

        // やや斜め上から見下ろすピッチ角（下向き 8度〜10度程度）
        const pitch = 0.15;
        // わずかに外側を向くヨー角
        const yaw = -0.06 * (params.panDir || 1) * intensity;

        return {
            frame: 0,
            target: {
                x: target.x - swayX * 0.5,
                y: footTargetY,
                z: target.z,
            },
            rotation: {
                x: pitch,
                y: yaw,
                z: 0,
            },
            distance: distance * (1.0 + 0.06 * intensity),
            fov: baseFov,
        };
    },

    createEndKeyframe(ctx: PatternContext, startKf: CameraKeyframe): CameraKeyframe {
        const { target, params, intensity } = ctx;

        const footTargetY = startKf.target.y;
        const swayX = 1.8 * (params.panDir || 1) * intensity;

        // 終了時は逆側へスライドし、足の運びを追従
        return {
            frame: 0,
            target: {
                x: target.x + swayX * 0.5,
                y: footTargetY + 0.15,
                z: target.z,
            },
            rotation: {
                x: startKf.rotation.x + 0.03 * (params.verticalDir || 1),
                y: -startKf.rotation.y, // 左右へゆっくり首を振る
                z: 0,
            },
            // わずかに寄る（または引く）余韻
            distance: startKf.distance * (1.0 - 0.08 * (params.dollyDir || 1) * intensity),
            fov: startKf.fov,
        };
    },
};