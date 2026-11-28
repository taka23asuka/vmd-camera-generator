import type React from 'react';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next'; // ← 追加
import { X, HelpCircle, Scissors, Lock, Play, Sparkles, Shield } from 'lucide-react';
import packageJson from '../../package.json';

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * アプリの使い方、カメラワーク一覧、キーボードショートカット、バージョン＆ライセンス情報を案内するモーダル
 */
export function HelpModal({ isOpen, onClose }: HelpModalProps) {
  const { t } = useTranslation(); // ← 追加

  // ESCキーでモーダルを閉じる
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm animate-fadeIn">
      {/* モーダル本体ボックス */}
      <div
        className="relative flex max-h-[85vh] w-full max-w-2xl flex-col rounded-2xl border border-slate-700/60 bg-slate-900 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* モーダルヘッダー */}
        <div className="flex items-center justify-between border-b border-slate-800 px-6 py-4 bg-slate-900/90">
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-500/20 text-cyan-400">
              <HelpCircle size={18} />
            </div>
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                {t('help.title')}
                <span className="rounded bg-cyan-950 px-1.5 py-0.2 text-[10px] font-mono text-cyan-400 border border-cyan-800/50">
                  v{packageJson.version}
                </span>
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
            aria-label={t('help.close')}
          >
            <X size={18} />
          </button>
        </div>

        {/* モーダルコンテンツ（スクロール可能） */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 text-xs text-slate-300">
          {/* セクション1: 基本のワークフロー */}
          <section className="space-y-2">
            <h3 className="text-sm font-semibold text-cyan-400 flex items-center gap-1.5">
              <Sparkles size={15} />
              {t('help.workflow.title')}
            </h3>
            <ol className="list-decimal list-inside space-y-1 text-slate-400 pl-1">
              <li>
                <strong className="text-slate-200">{t('help.workflow.step1Label')} </strong>
                {t('help.workflow.step1Text')}
              </li>
              <li>
                <strong className="text-slate-200">{t('help.workflow.step2Label')} </strong>
                {t('help.workflow.step2Text')}
              </li>
              <li>
                <strong className="text-slate-200">{t('help.workflow.step3Label')} </strong>
                {t('help.workflow.step3Text')}
              </li>
              <li>
                <strong className="text-slate-200">{t('help.workflow.step4Label')} </strong>
                {t('help.workflow.step4Text')}
              </li>
              <li>
                <strong className="text-slate-200">{t('help.workflow.step5Label')} </strong>
                {t('help.workflow.step5Text')}
              </li>
            </ol>
          </section>

          {/* セクション2: 便利なキーボードショートカット */}
          <section className="space-y-2">
            <h3 className="text-sm font-semibold text-cyan-400 flex items-center gap-1.5">
              <Play size={15} />
              {t('help.shortcuts.title')}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
              <div className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-800/40 px-3 py-2">
                <span className="text-slate-400">{t('help.shortcuts.playPause')}</span>
                <kbd className="rounded bg-slate-800 px-2 py-0.5 font-mono text-cyan-300 border border-slate-700">Space</kbd>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-800/40 px-3 py-2">
                <span className="text-slate-400">{t('help.shortcuts.stepBack')}</span>
                <kbd className="rounded bg-slate-800 px-2 py-0.5 font-mono text-cyan-300 border border-slate-700">
                  {t('help.shortcuts.arrowLeft')}
                </kbd>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-800/40 px-3 py-2">
                <span className="text-slate-400">{t('help.shortcuts.stepForward')}</span>
                <kbd className="rounded bg-slate-800 px-2 py-0.5 font-mono text-cyan-300 border border-slate-700">
                  {t('help.shortcuts.arrowRight')}
                </kbd>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-800/40 px-3 py-2">
                <span className="text-slate-400">{t('help.shortcuts.undo')}</span>
                <kbd className="rounded bg-slate-800 px-2 py-0.5 font-mono text-cyan-300 border border-slate-700">Ctrl + Z</kbd>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-800/40 px-3 py-2">
                <span className="text-slate-400">{t('help.shortcuts.redo')}</span>
                <kbd className="rounded bg-slate-800 px-2 py-0.5 font-mono text-cyan-300 border border-slate-700">Ctrl + Y / Ctrl+Shift+Z</kbd>
              </div>
            </div>
          </section>

          {/* セクション3: タイムライン編集のコツ */}
          <section className="space-y-2">
            <h3 className="text-sm font-semibold text-cyan-400 flex items-center gap-1.5">
              <Scissors size={15} />
              {t('help.tips.title')}
            </h3>
            <ul className="space-y-1.5 text-slate-400 pl-1">
              <li>
                • <strong className="text-slate-200">{t('help.tips.jumpLabel')} </strong>
                {t('help.tips.jumpText')}
              </li>
              <li>
                • <strong className="text-slate-200"><Lock size={11} className="inline text-cyan-400 mx-0.5" /> {t('help.tips.lockLabel')} </strong>
                {t('help.tips.lockText')}
              </li>
              <li>
                • <strong className="text-slate-200"><Scissors size={11} className="inline text-cyan-400 mx-0.5" /> {t('help.tips.splitLabel')} </strong>
                {t('help.tips.splitText')}
              </li>
            </ul>
          </section>

          {/* セクション4: カメラワークパターン解説 */}
          <section className="space-y-2">
            <h3 className="text-sm font-semibold text-cyan-400">
              {t('help.patterns.title')}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-slate-400">
              <div className="rounded-lg border border-slate-800 bg-slate-800/20 p-2.5">
                <strong className="text-slate-200">{t('help.patterns.wideName')}:</strong><br />
                {t('help.patterns.wideDesc')}
              </div>
              <div className="rounded-lg border border-slate-800 bg-slate-800/20 p-2.5">
                <strong className="text-slate-200">{t('help.patterns.closeupName')}:</strong><br />
                {t('help.patterns.closeupDesc')}
              </div>
              <div className="rounded-lg border border-slate-800 bg-slate-800/20 p-2.5">
                <strong className="text-slate-200">{t('help.patterns.highangleName')}:</strong><br />
                {t('help.patterns.highangleDesc')}
              </div>
              <div className="rounded-lg border border-slate-800 bg-slate-800/20 p-2.5">
                <strong className="text-slate-200">{t('help.patterns.lowangleName')}:</strong><br />
                {t('help.patterns.lowangleDesc')}
              </div>
              <div className="rounded-lg border border-slate-800 bg-slate-800/20 p-2.5">
                <strong className="text-slate-200">{t('help.patterns.orbitName')}:</strong><br />
                {t('help.patterns.orbitDesc')}
              </div>
              <div className="rounded-lg border border-slate-800 bg-slate-800/20 p-2.5">
                <strong className="text-slate-200">{t('help.patterns.dollyName')}:</strong><br />
                {t('help.patterns.dollyDesc')}
              </div>
              <div className="rounded-lg border border-slate-800 bg-slate-800/20 p-2.5">
                <strong className="text-slate-200">{t('help.patterns.dutchName')}:</strong><br />
                {t('help.patterns.dutchDesc')}
              </div>
              <div className="rounded-lg border border-slate-800 bg-slate-800/20 p-2.5">
                <strong className="text-slate-200">{t('help.patterns.tiltName')}:</strong><br />
                {t('help.patterns.tiltDesc')}
              </div>
              <div className="rounded-lg border border-slate-800 bg-slate-800/20 p-2.5">
                <strong className="text-slate-200">{t('help.patterns.snapName')}:</strong><br />
                {t('help.patterns.snapDesc')}
              </div>
              <div className="rounded-lg border border-slate-800 bg-slate-800/20 p-2.5">
                <strong className="text-slate-200">{t('help.patterns.slideName')}:</strong><br />
                {t('help.patterns.slideDesc')}
              </div>
              <div className="rounded-lg border border-slate-800 bg-slate-800/20 p-2.5">
                <strong className="text-slate-200">{t('help.patterns.footworkName')}:</strong><br />
                {t('help.patterns.footworkDesc')}
              </div>
              <div className="rounded-lg border border-slate-800 bg-slate-800/20 p-2.5">
                <strong className="text-slate-200">{t('help.patterns.tiltDownName')}:</strong><br />
                {t('help.patterns.tiltDownDesc')}
              </div>
            </div>
          </section>

          {/* セクション5: バージョン ＆ ライセンス情報 */}
          <section className="rounded-xl border border-slate-800 bg-slate-950/50 p-4 space-y-2">
            <h3 className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
              <Shield size={14} className="text-cyan-400" />
              {t('help.license.title')}
            </h3>
            <div className="space-y-1 text-[11px] text-slate-400 leading-relaxed">
              <p>
                <strong className="text-slate-300">VMD Camera Generator</strong> (v{packageJson.version})<br />
                {t('help.license.developedBy')} <span className="text-cyan-300 font-medium">taka23</span>
              </p>
              <p
                className="pt-1"
                dangerouslySetInnerHTML={{
                  __html: `${t('help.license.p1')}<br />${t('help.license.p2')}<br />${t('help.license.p3')}`,
                }}
              />
            </div>
          </section>
        </div>

        {/* モーダルフッター */}
        <div className="flex items-center justify-end border-t border-slate-800 px-6 py-3 bg-slate-900/90">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-cyan-500 px-4 py-1.5 text-xs font-bold text-white shadow-md shadow-cyan-500/20 transition-all hover:brightness-110 active:scale-95"
          >
            {t('help.close')}
          </button>
        </div>
      </div>
    </div>
  );
}