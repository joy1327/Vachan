import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Heart, Shield, Sparkles, ExternalLink } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const Footer = () => {
  const { isEnglish, currentLangConfig } = useLanguage();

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
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <span className="font-gujarati text-2xl font-bold text-ivory block leading-none">
                  વચન
                </span>
                <span className="text-[11px] uppercase tracking-wider text-gold font-sans font-semibold">
                  {isEnglish ? 'Holy Bible Platform' : 'પવિત્ર બાઇબલ પ્લેટફોર્મ'}
                </span>
              </div>
            </div>
            <p className="text-xs sm:text-sm font-gujarati text-ivory/80 leading-relaxed">
              {isEnglish
                ? 'A serene and accessible digital sanctuary to encounter God’s Word, study Scripture, pray, and grow spiritually.'
                : 'ઈશ્વરના વચનને તમારી માતૃભાષા ગુજરાતીમાં વાંચવા, સમજવા અને દૈનિક જીવનમાં લાગુ પાડવા માટેનું એક શાંત અને પવિત્ર ડિજિટલ મંચ.'}
            </p>
            <p className="text-xs font-serif italic text-gold/90 border-l-2 border-gold pl-3 py-0.5">
              “Read. Reflect. Pray. Grow in Faith.”
            </p>
          </div>

          {/* Quick Navigation */}
          <div>
            <h3 className="font-gujarati text-sm font-bold text-gold uppercase tracking-wider mb-4 border-b border-forest-light/60 pb-2.5">
              {isEnglish ? 'Navigation' : 'ઝડપી કડીઓ (Navigation)'}
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm font-gujarati text-ivory/80">
              <li>
                <Link to="/" className="hover:text-gold transition-colors flex items-center gap-1.5">
                  <span>•</span>
                  <span>{isEnglish ? 'Home' : 'મુખ્ય પૃષ્ઠ'}</span>
                </Link>
              </li>
              <li>
                <Link to="/read" className="hover:text-gold transition-colors flex items-center gap-1.5">
                  <span>•</span>
                  <span>{isEnglish ? 'Read Bible' : 'બાઇબલ વાંચો'}</span>
                </Link>
              </li>
              <li>
                <Link to="/songs" className="hover:text-gold transition-colors flex items-center gap-1.5">
                  <span>•</span>
                  <span>{isEnglish ? 'Gujarati Song Sangrah' : 'ગુજરાતી ખ્રિસ્તી ગીત સંગ્રહ'}</span>
                </Link>
              </li>
              <li>
                <Link to="/daily-verse" className="hover:text-gold transition-colors flex items-center gap-1.5">
                  <span>•</span>
                  <span>{isEnglish ? 'Daily Verse' : 'આજનું વચન'}</span>
                </Link>
              </li>
              <li>
                <Link to="/study" className="hover:text-gold transition-colors flex items-center gap-1.5">
                  <span>•</span>
                  <span>{isEnglish ? 'Bible Study' : 'બાઇબલ અભ્યાસ'}</span>
                </Link>
              </li>
              <li>
                <Link to="/plans" className="hover:text-gold transition-colors flex items-center gap-1.5">
                  <span>•</span>
                  <span>{isEnglish ? 'Reading Plans' : 'વાંચન યોજનાઓ'}</span>
                </Link>
              </li>
              <li>
                <Link to="/prayer" className="hover:text-gold transition-colors flex items-center gap-1.5">
                  <span>•</span>
                  <span>{isEnglish ? 'Prayer Room' : 'પ્રાર્થના કક્ષ'}</span>
                </Link>
              </li>
              <li>
                <Link to="/community" className="hover:text-gold transition-colors flex items-center gap-1.5">
                  <span>•</span>
                  <span>{isEnglish ? 'Community' : 'ખ્રિસ્તી સંગત'}</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Spiritual Topics */}
          <div>
            <h3 className="font-gujarati text-sm font-bold text-gold uppercase tracking-wider mb-4 border-b border-forest-light/60 pb-2.5">
              {isEnglish ? 'Scripture Topics' : 'વિષયવાર શાસ્ત્ર (Topics)'}
            </h3>
            <div className="grid grid-cols-2 gap-2 text-xs sm:text-sm font-gujarati text-ivory/80">
              <Link to="/study/love-and-compassion" className="hover:text-gold transition-colors">
                • {isEnglish ? 'Love' : 'પ્રેમ (Love)'}
              </Link>
              <Link to="/study/prayer" className="hover:text-gold transition-colors">
                • {isEnglish ? 'Prayer' : 'પ્રાર્થના (Prayer)'}
              </Link>
              <Link to="/study/faith" className="hover:text-gold transition-colors">
                • {isEnglish ? 'Faith' : 'વિશ્વાસ (Faith)'}
              </Link>
              <Link to="/study/forgiveness" className="hover:text-gold transition-colors">
                • {isEnglish ? 'Forgiveness' : 'ક્ષમા (Forgive)'}
              </Link>
              <Link to="/study/peace-and-comfort" className="hover:text-gold transition-colors">
                • {isEnglish ? 'Peace' : 'શાંતિ (Peace)'}
              </Link>
              <Link to="/study/gratitude" className="hover:text-gold transition-colors">
                • {isEnglish ? 'Gratitude' : 'આભાર (Thanks)'}
              </Link>
              <Link to="/study/hope" className="hover:text-gold transition-colors">
                • {isEnglish ? 'Hope' : 'આશા (Hope)'}
              </Link>
              <Link to="/study/courage" className="hover:text-gold transition-colors">
                • {isEnglish ? 'Courage' : 'હિંમત (Courage)'}
              </Link>
            </div>
          </div>

          {/* Translation Attribution & Security */}
          <div className="space-y-3.5">
            <h3 className="font-gujarati text-sm font-bold text-gold uppercase tracking-wider border-b border-forest-light/60 pb-2.5">
              {isEnglish ? 'Translation Attribution' : 'અનુવાદ માહિતી (Attribution)'}
            </h3>
            <div className="p-3.5 rounded-2xl bg-forest/80 border border-forest-light text-xs space-y-2 text-ivory/80 font-gujarati">
              <div className="flex items-center gap-1.5 text-gold font-bold">
                <Shield className="w-3.5 h-3.5" />
                <span>
                  {isEnglish
                    ? currentLangConfig.name + ' Holy Bible'
                    : 'સંપૂર્ણ અધિકૃત શાસ્ત્ર આધારિત'}
                </span>
              </div>
              <p className="text-[11px] leading-relaxed text-ivory/70">
                {isEnglish
                  ? 'All 66 books, 1,189 chapters, and 31,104 verses available in both IRV Gujarati (CC BY-SA 4.0) and KJV English (Public Domain).'
                  : 'સંપૂર્ણ ૬૬ પુસ્તકો, ૧,૧૮૯ અધ્યાયો અને ૩૧,૧૦૪ કલમો ઇન્ડિયન રિવાઇઝ્ડ વર્ઝન (IRV) ગુજરાતી અને કિંગ જેમ્સ વર્ઝન (KJV) હેઠળ ઉપલબ્ધ.'}
              </p>
              <div className="pt-1">
                <Link
                  to="/about#licensing"
                  className="text-gold hover:underline text-[11px] inline-flex items-center gap-1 font-semibold"
                >
                  <span>{isEnglish ? 'Licensing & Copyright Details' : 'કૉપિરાઇટ અને લાયસન્સ વિગત'}</span>
                  <ExternalLink className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-forest-light/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory/60 font-sans">
          <p>© {new Date().getFullYear()} વચન (Vachan). All rights reserved.</p>
          <div className="flex items-center gap-6 font-gujarati">
            <Link to="/about" className="hover:text-gold transition-colors">
              {isEnglish ? 'About Us' : 'અમારા વિશે'}
            </Link>
            <Link to="/about#licensing" className="hover:text-gold transition-colors">
              {isEnglish ? 'Licensing' : 'લાયસન્સ'}
            </Link>
            <Link to="/dashboard" className="hover:text-gold transition-colors">
              {isEnglish ? 'Settings' : 'સેટિંગ્સ'}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
