
import React from 'react';
import { FileText, Database, Globe, Cpu, User, FileCheck, Sparkles, ArrowDown, Search } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export const ProposalView: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500 transition-colors">
        {/* Header */}
        <div className="bg-islamic-bg dark:bg-gray-900 border-b-4 border-islamic-dark p-8 text-center relative transition-colors">
            <div className="absolute top-4 left-4 text-islamic-gold/30">
                <FileText size={100} strokeWidth={0.5} />
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-islamic-dark dark:text-islamic-gold mb-2">{t('mahdiyar.proposal.title')}</h1>
            <p className="text-gray-600 dark:text-gray-300 text-lg">{t('mahdiyar.proposal.subtitle')}</p>
            <div className="mt-6 inline-block bg-white dark:bg-gray-800 px-4 py-2 rounded-full shadow-sm border border-gray-200 dark:border-gray-600 text-sm text-gray-700 dark:text-gray-200">
                <strong>{t('mahdiyar.proposal.executor')}</strong>
            </div>
        </div>

        <div className="p-6 md:p-10 space-y-10">
            {/* Section 1 */}
            <section>
                <h2 className="flex items-center text-xl font-bold text-islamic-dark dark:text-islamic-gold mb-4 pr-4 rtl:border-r-4 ltr:border-l-4 border-islamic-gold">
                    {t('mahdiyar.proposal.sec1_title')}
                </h2>
                <p className="text-justify text-gray-700 dark:text-gray-300 leading-8">
                    {t('mahdiyar.proposal.sec1_text')}
                </p>
            </section>

            {/* Section 2 */}
            <section>
                <h2 className="flex items-center text-xl font-bold text-islamic-dark dark:text-islamic-gold mb-4 pr-4 rtl:border-r-4 ltr:border-l-4 border-islamic-gold">
                    {t('mahdiyar.proposal.sec2_title')}
                </h2>
                <p className="text-justify text-gray-700 dark:text-gray-300 leading-8 mb-4">
                    {t('mahdiyar.proposal.sec2_text')}
                </p>
                <div className="bg-islamic-bg dark:bg-gray-700/30 rtl:border-r-4 ltr:border-l-4 border-islamic-gold p-4 rounded-lg transition-colors">
                    <p className="text-gray-800 dark:text-gray-200 font-medium">
                        <strong>{t('mahdiyar.proposal.sec2_problem_label')}</strong> {t('mahdiyar.proposal.sec2_problem_text')}
                    </p>
                </div>
            </section>

            {/* Section 3 */}
            <section>
                <h2 className="flex items-center text-xl font-bold text-islamic-dark dark:text-islamic-gold mb-4 pr-4 rtl:border-r-4 ltr:border-l-4 border-islamic-gold">
                    {t('mahdiyar.proposal.sec3_title')}
                </h2>
                <p className="mb-4 text-gray-700 dark:text-gray-300"><strong>{t('mahdiyar.proposal.sec3_main_goal')}</strong></p>
                
                <h3 className="font-bold text-gray-800 dark:text-gray-200 mt-6 mb-2">{t('mahdiyar.proposal.sec3_sub_goals')}</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 px-4 marker:text-islamic-gold">
                    <li>{t('mahdiyar.proposal.sec3_list1')}</li>
                    <li>{t('mahdiyar.proposal.sec3_list2')}</li>
                    <li>{t('mahdiyar.proposal.sec3_list3')}</li>
                    <li>{t('mahdiyar.proposal.sec3_list4')}</li>
                    <li>{t('mahdiyar.proposal.sec3_list5')}</li>
                </ul>
            </section>

            {/* Section 5 Diagram */}
            <section>
                <h2 className="flex items-center text-xl font-bold text-islamic-dark dark:text-islamic-gold mb-4 pr-4 rtl:border-r-4 ltr:border-l-4 border-islamic-gold">
                    {t('mahdiyar.proposal.sec5_title')}
                </h2>
                <p className="text-gray-700 dark:text-gray-300 mb-8">{t('mahdiyar.proposal.sec5_text')}</p>
                
                {/* Tree Diagram Container */}
                <div className="relative flex flex-col items-center w-full max-w-3xl mx-auto my-8 select-none font-sans" dir="ltr">
                    
                    {/* Level 1: User */}
                    <div className="z-10 flex flex-col items-center group">
                        <div className="w-40 p-3 bg-white dark:bg-gray-700 border-2 border-gray-200 dark:border-gray-600 rounded-2xl shadow-md flex flex-col items-center transition-all duration-300 group-hover:border-islamic-gold group-hover:shadow-lg group-hover:-translate-y-1">
                            <div className="p-2 bg-gray-100 dark:bg-gray-600 rounded-full mb-2 text-gray-600 dark:text-gray-200">
                                <User size={24} />
                            </div>
                            <span className="font-bold text-xs text-gray-800 dark:text-gray-200">{t('mahdiyar.proposal.sec5_step1')}</span>
                        </div>
                        {/* Line Down */}
                        <div className="h-8 w-0.5 bg-gray-300 dark:bg-gray-600"></div>
                    </div>

                    {/* Splitter Bracket */}
                    <div className="flex flex-col items-center w-full max-w-md">
                        {/* Top Bracket Line */}
                        <div className="w-full h-4 border-t-2 border-l-2 border-r-2 border-gray-300 dark:border-gray-600 rounded-t-xl"></div>
                    </div>

                    {/* Level 2: Parallel Processing */}
                    <div className="flex justify-between w-full max-w-md px-4 -mt-1 z-10 gap-4">
                        {/* Branch 1: Database */}
                        <div className="flex flex-col items-center w-1/2">
                            <div className="h-4 w-0.5 bg-gray-300 dark:bg-gray-600 -mt-4"></div>
                            <div className="w-full p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 rounded-xl shadow-sm flex flex-col items-center text-center hover:shadow-md transition-all duration-300 hover:-translate-y-1 mt-0 h-full justify-center">
                                <div className="p-1.5 bg-white dark:bg-blue-900/50 rounded-full mb-1 text-blue-600 dark:text-blue-300 shadow-sm">
                                    <Database size={18} />
                                </div>
                                <span className="font-bold text-xs text-blue-900 dark:text-blue-100 leading-tight">{t('mahdiyar.proposal.sec5_label_kb')}</span>
                            </div>
                            <div className="h-4 w-0.5 bg-gray-300 dark:bg-gray-600"></div>
                        </div>

                        {/* Branch 2: Web Search */}
                        <div className="flex flex-col items-center w-1/2">
                            <div className="h-4 w-0.5 bg-gray-300 dark:bg-gray-600 -mt-4"></div>
                            <div className="w-full p-3 bg-green-50 dark:bg-green-900/20 border border-green-100 dark:border-green-800 rounded-xl shadow-sm flex flex-col items-center text-center hover:shadow-md transition-all duration-300 hover:-translate-y-1 mt-0 h-full justify-center">
                                <div className="p-1.5 bg-white dark:bg-green-900/50 rounded-full mb-1 text-green-600 dark:text-green-300 shadow-sm">
                                    <Globe size={18} />
                                </div>
                                <span className="font-bold text-xs text-green-900 dark:text-green-100 leading-tight">{t('mahdiyar.proposal.sec5_label_web')}</span>
                            </div>
                            <div className="h-4 w-0.5 bg-gray-300 dark:bg-gray-600"></div>
                        </div>
                    </div>

                    {/* Convergence Bracket */}
                    <div className="flex flex-col items-center w-full max-w-md -mt-1">
                        <div className="w-full h-4 border-b-2 border-l-2 border-r-2 border-gray-300 dark:border-gray-600 rounded-b-xl"></div>
                        <div className="h-8 w-0.5 bg-gray-300 dark:bg-gray-600"></div>
                    </div>

                    {/* Level 3: RAG Engine */}
                    <div className="z-10 flex flex-col items-center">
                        <div className="w-56 p-3 bg-gradient-to-r from-purple-50 to-indigo-50 dark:from-purple-900/20 dark:to-indigo-900/20 border border-indigo-100 dark:border-indigo-800 rounded-2xl shadow-md flex items-center gap-3 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                            <div className="p-2 bg-white dark:bg-indigo-900/50 rounded-full text-indigo-600 dark:text-indigo-300 shadow-sm shrink-0">
                                <Cpu size={20} />
                            </div>
                            <div className="flex flex-col text-left">
                                <span className="font-bold text-xs text-indigo-900 dark:text-indigo-100">{t('mahdiyar.proposal.sec5_label_rag')}</span>
                                <span className="text-[10px] text-indigo-500 dark:text-indigo-300">Context Augmentation</span>
                            </div>
                        </div>
                        <div className="h-8 w-0.5 bg-gray-300 dark:bg-gray-600"></div>
                    </div>

                    {/* Level 4: Gemini Model */}
                    <div className="z-10 flex flex-col items-center">
                        <div className="w-64 p-4 bg-islamic-dark text-white rounded-2xl shadow-xl flex flex-col items-center text-center relative overflow-hidden ring-4 ring-gray-50 dark:ring-gray-700 ring-offset-2 dark:ring-offset-gray-900">
                            {/* Animated Background */}
                            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '12px 12px' }}></div>
                            
                            <div className="relative z-10 flex items-center gap-2 mb-1">
                                <Sparkles className="text-islamic-gold animate-pulse" size={16} />
                                <span className="font-extrabold text-sm tracking-widest text-islamic-gold">GEMINI 2.5</span>
                            </div>
                            <span className="text-xs font-light relative z-10 text-gray-200">{t('mahdiyar.proposal.sec5_step4')}</span>
                        </div>
                        <div className="h-8 w-0.5 bg-gray-300 dark:bg-gray-600 flex items-center justify-center overflow-visible">
                            <ArrowDown size={12} className="text-gray-400 translate-y-3" />
                        </div>
                    </div>

                    {/* Level 5: Output */}
                    <div className="z-10 mt-1">
                        <div className="w-48 p-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-2xl shadow-md flex items-center justify-center gap-2 hover:shadow-md transition-all">
                            <FileCheck size={18} className="text-amber-600 dark:text-amber-400" />
                            <span className="font-bold text-xs text-amber-900 dark:text-amber-100">{t('mahdiyar.proposal.sec5_step5')}</span>
                        </div>
                    </div>

                </div>
                <p className="text-center text-xs text-gray-400 mt-6">{t('mahdiyar.proposal.sec5_diagram_label')}</p>
            </section>
        </div>
    </div>
  );
};
