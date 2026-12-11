import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Shield, ExternalLink } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-forest-deep text-ivory/90 border-t border-forest-light/60 mt-auto">
      {/* Top Banner Accent Line */}
      <div className="h-1 bg-gradient-to-r from-gold/40 via-gold to-gold/40" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand & Mission Statement */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-forest via-forest-light to-forest-deep border border-gold/40 flex items-center justify-center text-gold shadow-md">
                <BookOpen className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <span className="font-gujarati text-2xl font-bold text-ivory block leading-none">
                  {t('meta.brand')}
                </span>
                <span className="text-[11px] uppercase tracking-wider text-gold font-sans font-semibold">
                  {t('meta.platformLabel')}
                </span>
              </div>
            </div>
            <p className="text-xs sm:text-sm font-gujarati text-ivory/80 leading-relaxed">
              {t('footer.description')}
            </p>
            <p className="text-xs font-serif italic text-gold/90 border-l-2 border-gold pl-3 py-0.5">
              {t('footer.motto')}
            </p>
          </div>

          {/* Quick Navigation */}
          <div>
            <h3 className="font-gujarati text-sm font-bold text-gold uppercase tracking-wider mb-4 border-b border-forest-light/60 pb-2.5">
              {t('footer.navigationHeading')}
            </h3>
            <ul className="space-y-1.5 text-xs sm:text-sm font-gujarati text-ivory/85">
              <li>
                <Link to="/" className="hover:text-gold transition-colors flex items-center gap-1.5 py-1">
                  <span aria-hidden="true">•</span>
                  <span>{t('nav.home')}</span>
                </Link>
              </li>
              <li>
                <Link to="/read" className="hover:text-gold transition-colors flex items-center gap-1.5 py-1">
                  <span aria-hidden="true">•</span>
                  <span>{t('hero.ctaRead')}</span>
                </Link>
              </li>
              <li>
                <Link to="/songs" className="hover:text-gold transition-colors flex items-center gap-1.5 py-1">
                  <span aria-hidden="true">•</span>
                  <span>{t('nav.songs')}</span>
                </Link>
              </li>
              <li>
                <Link to="/daily-verse" className="hover:text-gold transition-colors flex items-center gap-1.5 py-1">
                  <span aria-hidden="true">•</span>
                  <span>{t('nav.dailyVerse')}</span>
                </Link>
              </li>
              <li>
                <Link to="/study" className="hover:text-gold transition-colors flex items-center gap-1.5 py-1">
                  <span aria-hidden="true">•</span>
                  <span>{t('study.title')}</span>
                </Link>
              </li>
              <li>
                <Link to="/plans" className="hover:text-gold transition-colors flex items-center gap-1.5 py-1">
                  <span aria-hidden="true">•</span>
                  <span>{t('plans.title')}</span>
                </Link>
              </li>
              <li>
                <Link to="/prayer" className="hover:text-gold transition-colors flex items-center gap-1.5 py-1">
                  <span aria-hidden="true">•</span>
                  <span>{t('prayer.title')}</span>
                </Link>
              </li>
              <li>
                <Link to="/community" className="hover:text-gold transition-colors flex items-center gap-1.5 py-1">
                  <span aria-hidden="true">•</span>
                  <span>{t('community.title')}</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Spiritual Topics */}
          <div>
            <h3 className="font-gujarati text-sm font-bold text-gold uppercase tracking-wider mb-4 border-b border-forest-light/60 pb-2.5">
              {t('footer.topicsHeading')}
            </h3>
            <div className="grid grid-cols-2 gap-x-2 gap-y-1 text-xs sm:text-sm font-gujarati text-ivory/85">
              <Link to="/study/love-and-compassion" className="hover:text-gold transition-colors py-1">
                <span aria-hidden="true">• </span>{t('footer.topicLove')}
              </Link>
              <Link to="/study/prayer" className="hover:text-gold transition-colors py-1">
                <span aria-hidden="true">• </span>{t('footer.topicPrayer')}
              </Link>
              <Link to="/study/faith" className="hover:text-gold transition-colors py-1">
                <span aria-hidden="true">• </span>{t('footer.topicFaith')}
              </Link>
              <Link to="/study/forgiveness" className="hover:text-gold transition-colors py-1">
                <span aria-hidden="true">• </span>{t('footer.topicForgiveness')}
              </Link>
              <Link to="/study/peace-and-comfort" className="hover:text-gold transition-colors py-1">
                <span aria-hidden="true">• </span>{t('footer.topicPeace')}
              </Link>
              <Link to="/study/gratitude" className="hover:text-gold transition-colors py-1">
                <span aria-hidden="true">• </span>{t('footer.topicGratitude')}
              </Link>
              <Link to="/study/hope" className="hover:text-gold transition-colors py-1">
                <span aria-hidden="true">• </span>{t('footer.topicHope')}
              </Link>
              <Link to="/study/courage" className="hover:text-gold transition-colors py-1">
                <span aria-hidden="true">• </span>{t('footer.topicCourage')}
              </Link>
            </div>
          </div>

          {/* Translation Attribution & Security */}
          <div className="space-y-3.5">
            <h3 className="font-gujarati text-sm font-bold text-gold uppercase tracking-wider border-b border-forest-light/60 pb-2.5">
              {t('footer.attributionHeading')}
            </h3>
            <div className="p-4 rounded-2xl bg-forest/80 border border-forest-light text-xs space-y-2 text-ivory/85 font-gujarati">
              <div className="flex items-center gap-1.5 text-gold font-bold">
                <Shield className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t('footer.attributionBadge')}</span>
              </div>
              <p className="text-xs leading-relaxed text-ivory/80">
                {t('footer.attributionDesc')}
              </p>
              <div className="pt-1">
                <Link
                  to="/about#licensing"
                  className="text-gold hover:underline text-xs inline-flex items-center gap-1 font-semibold py-1"
                >
                  <span>{t('footer.licensingLink')}</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-forest-light/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory/80 font-sans">
          <p>{t('footer.copyright', { year: new Date().getFullYear() })}</p>
          <div className="flex items-center gap-5 font-gujarati flex-wrap justify-center">
            <Link to="/about" className="hover:text-gold transition-colors py-1.5">
              {t('footer.aboutLink')}
            </Link>
            <Link to="/about#contact" className="hover:text-gold transition-colors py-1.5">
              {t('footer.contactLink')}
            </Link>
            <Link to="/about#licensing" className="hover:text-gold transition-colors py-1.5">
              {t('footer.licenseLink')}
            </Link>
            <Link to="/dashboard" className="hover:text-gold transition-colors py-1.5">
              {t('footer.settingsLink')}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
