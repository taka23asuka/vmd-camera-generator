import type { CameraKeyframe, CameraPatternStrategy, PatternContext } from '@/types';

/**
 * ティルトダウン (tilt_down)
 *
 * 顔や上半身のアップからスタートし、リズムに合わせて足元・全身へ
 * 滑らかに視線を流していくバーティカル・カメラワーク。
 * 縦画面特有の「縦の構図の広さ」を最大限に活かします。
 */
export const tiltDownStrategy: CameraPatternStrategy = {
	id: 'tilt_down',
	name: 'ティルトダウン',
	category: 'angle',
	baseWeight: 9,

	createStartKeyframe(ctx: PatternContext): CameraKeyframe {
		const { target, baseDistance, baseFov, closeupDistance, params, intensity } = ctx;

		// 開始は顔〜目線付近（通常の target.y、またはわずかに上）
		const startY = target.y + 0.3 * intensity;

		// 開始時は表情が際立つ近めの距離
		const startDistance = Math.min(closeupDistance * 1.15, baseDistance * 0.45);

		// わずかな左右の傾き（エモさの演出）
		const roll = -0.05 * (params.panDir || 1) * intensity;
		const yaw = 0.05 * (params.orbitDir || 1) * intensity;

		return {
			frame: 0,
			target: {
				x: target.x,
				y: startY,
				z: target.z,
			},
			rotation: {
				x: -0.05, // ほぼ正面からわずかに見上げ気味の表情キャッチ
				y: yaw,
				z: roll,
			},
			distance: startDistance,
			fov: baseFov * 0.95, // わずかに望遠気味にして表情を引き締める
		};
	},

	createEndKeyframe(ctx: PatternContext, startKf: CameraKeyframe): CameraKeyframe {
		const { target, baseDistance, params, intensity } = ctx;

		// 終了時は視線（注視点）を腰〜膝・足元付近へ下げる
		// 元の target.y（約12〜15）から、膝〜すね付近（約4〜5）へ降下
		const endY = Math.max(2.5, target.y * 0.35);

		// 全身のダンスの動きが見えるよう、適度に引き（フル〜ミドル）に移行
		const endDistance = baseDistance * (0.65 + 0.1 * intensity);

		// 上から足元を見下ろすピッチ角度（下向き）
		const pitchDown = 0.18 * intensity;

		return {
			frame: 0,
			target: {
				x: target.x + 0.5 * (params.panDir || 1) * intensity,
				y: endY,
				z: target.z,
			},
			rotation: {
				x: pitchDown,
				y: -startKf.rotation.y * 0.5,
				z: 0,
			},
			distance: endDistance,
			fov: ctx.baseFov,
		};
	},
};