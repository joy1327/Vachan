import React, { useState } from 'react';
import {
  BookOpen,
  Heart,
  Shield,
  Send,
  Sparkles,
  Info,
  CheckCircle2,
  Mail,
  HelpCircle,
  Award,
} from 'lucide-react';
import { useToast } from '../context/ToastContext';
import { useLanguage } from '../context/LanguageContext';

export const About = () => {
  const { addToast } = useToast();
  const { isEnglish, currentLangConfig } = useLanguage();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    addToast(
      isEnglish
        ? 'Your message was received successfully. Thank you!'
        : 'તમારો સંદેશ સફળતાપૂર્વક મળ્યો છે. આભાર!',
      'success'
    );
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16 font-gujarati animate-fade-in pb-32 space-y-16">
      {/* Header & Mission Statement */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest/10 dark:bg-darkBg text-forest dark:text-gold text-xs font-bold border border-forest/10">
          <BookOpen className="w-4 h-4 text-gold" />
          <span>{isEnglish ? 'About Vachan Platform' : 'વચન પ્લેટફોર્મ પરિચય'}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-forest-deep dark:text-ivory leading-tight">
          {isEnglish ? 'Vachan — Holy Bible & Spiritual Mission' : 'વચન — પવિત્ર બાઇબલ મિશન'}
        </h1>

        <blockquote className="text-base sm:text-lg italic text-vachanText-main dark:text-gray-200 border-l-4 border-gold pl-5 py-2 text-left bg-white dark:bg-darkBg-card p-5 rounded-r-2xl border border-stone-200/80 dark:border-darkBg-border shadow-card">
          “To make God's Word accessible and encourage a life of faith, prayer, love, and spiritual growth.”
          <span className="block mt-1.5 font-normal font-gujarati text-xs sm:text-sm text-vachanText-body dark:text-gray-400">
            {isEnglish
              ? '— A devoted digital home enabling believers and seekers to read Scripture, reflect deeply, and draw closer to God in everyday life.'
              : '— ગુજરાતી ભાષામાં ઈશ્વરનું પવિત્ર વચન દરેક હૃદય સુધી પહોંચાડવાનો અને વિશ્વાસ, પ્રાર્થના, પ્રેમ અને આત્મિક વિકાસને પ્રોત્સાહિત કરવાનો અમારો નમ્ર પ્રયાસ.'}
          </span>
        </blockquote>
      </div>

      {/* Mission & Vision Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border shadow-card space-y-3">
          <div className="w-11 h-11 rounded-2xl bg-forest/10 dark:bg-darkBg text-forest dark:text-gold flex items-center justify-center border border-forest/10">
            <Heart className="w-5 h-5 text-rose-500 fill-current" />
          </div>
          <h3 className="text-xl font-bold text-forest-deep dark:text-ivory">
            {isEnglish ? 'Our Mission' : 'અમારું મિશન (Our Mission)'}
          </h3>
          <p className="text-xs sm:text-sm text-vachanText-body dark:text-gray-300 leading-relaxed">
            {isEnglish
              ? 'To provide the Holy Bible in modern, elegant, and peaceful digital spaces for Gujarati and English readers worldwide. Leveraging technology to bring spiritual tools to every device.'
              : 'ગુજરાતી બોલતા દરેક વ્યક્તિને આધુનિક, સુંદર, ઉપયોગમાં સરળ અને શાંત ડિજિટલ વાતાવરણમાં પવિત્ર શાસ્ત્ર ઉપલબ્ધ કરાવવું. ટેકનોલોજી દ્વારા આધ્યાત્મિક સાધનોને ઘર-ઘર સુધી પહોંચાડવું.'}
          </p>
        </div>

        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border shadow-card space-y-3">
          <div className="w-11 h-11 rounded-2xl bg-gold/15 dark:bg-darkBg text-gold-dark dark:text-gold flex items-center justify-center border border-gold/30">
            <Sparkles className="w-5 h-5" />
          </div>
          <h3 className="text-xl font-bold text-forest-deep dark:text-ivory">
            {isEnglish ? 'Our Vision' : 'અમારું વિઝન (Our Vision)'}
          </h3>
          <p className="text-xs sm:text-sm text-vachanText-body dark:text-gray-300 leading-relaxed">
            {isEnglish
              ? 'To foster a digital community where people do not merely skim Scripture, but meditate upon it, pray continuously, and encourage each other in faith.'
              : 'એક એવી ખ્રિસ્તી ડિજિટલ સ્પેસનું નિર્માણ કરવું જ્યાં લોકો માત્ર શાસ્ત્ર વાંચે જ નહિ, પરંતુ તેનું મનન કરે, નિયમિત પ્રાર્થના કરે, વાંચન યોજનાઓ પૂર્ણ કરે અને એકબીજાને વિશ્વાસમાં ઉત્તેજન આપે.'}
          </p>
        </div>
      </div>

      {/* How the Platform Works */}
      <div className="rounded-3xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border p-6 sm:p-10 shadow-card space-y-6">
        <h2 className="text-2xl font-bold text-forest-deep dark:text-ivory">
          {isEnglish ? 'How the Platform Works' : 'પ્લેટફોર્મ કેવી રીતે કાર્ય કરે છે? (How it Works)'}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm text-vachanText-body dark:text-gray-300">
          <div className="space-y-2">
            <div className="w-8 h-8 rounded-xl bg-forest text-gold flex items-center justify-center font-bold text-sm shadow-xs border border-gold/30">
              ૧
            </div>
            <h4 className="font-bold text-forest-deep dark:text-ivory">
              {isEnglish ? 'Comprehensive Reader' : 'સંપૂર્ણ વાંચન સાધનો'}
            </h4>
            <p className="text-xs leading-relaxed">
              {isEnglish
                ? 'Font size adjustment, light and dark themes, verse bookmarking, highlighting palette, and personal reflections.'
                : 'ફોન્ટ સાઈઝ નિયંત્રણ, પ્રકાશ/અંધકાર થીમ, કલમ હાઇલાઇટિંગ, અંગત નોંધો અને બુકમાર્ક્સની સુવિધા.'}
            </p>
          </div>

          <div className="space-y-2">
            <div className="w-8 h-8 rounded-xl bg-forest text-gold flex items-center justify-center font-bold text-sm shadow-xs border border-gold/30">
              ૨
            </div>
            <h4 className="font-bold text-forest-deep dark:text-ivory">
              {isEnglish ? 'Discipleship & Audio' : 'શિક્ષણ અને શ્રવણ'}
            </h4>
            <p className="text-xs leading-relaxed">
              {isEnglish
                ? 'In-depth study modules on Christ’s parables, miracles, and systematic verse-by-verse speech audio narration.'
                : 'ઈસુના ઉપદેશો, ચમત્કારો અને દૃષ્ટાંતો પર આધારિત ઊંડાણપૂર્વક અભ્યાસ મોડ્યુલ અને દૈનિક મનન.'}
            </p>
          </div>

          <div className="space-y-2">
            <div className="w-8 h-8 rounded-xl bg-forest text-gold flex items-center justify-center font-bold text-sm shadow-xs border border-gold/30">
              ૩
            </div>
            <h4 className="font-bold text-forest-deep dark:text-ivory">
              {isEnglish ? 'Privacy & Security' : 'ગોપનીયતા અને સંગ્રહ'}
            </h4>
            <p className="text-xs leading-relaxed">
              {isEnglish
                ? 'Your notes, highlights, and journal reside privately in local storage without intrusive tracking.'
                : 'તમારી નોંધો અને બુકમાર્ક્સ સ્થાનિક બ્રાઉઝરમાં સુરક્ષિત રહે છે. કોઈ અનધિકૃત ટ્રેકિંગ થતું નથી.'}
            </p>
          </div>
        </div>
      </div>

      {/* Bible Translation & Attribution Notice */}
      <div id="licensing" className="p-6 sm:p-8 rounded-3xl bg-forest/5 dark:bg-darkBg border border-forest/15 dark:border-darkBg-border space-y-4 shadow-card">
        <div className="flex items-center gap-2 text-forest dark:text-gold font-bold text-lg">
          <Shield className="w-5 h-5 text-gold" />
          <span>
            {isEnglish
              ? 'Bible Translation & Licensing Attribution'
              : 'બાઇબલ અનુવાદ અને કૉપિરાઇટ માહિતી (Translation & Licensing)'}
          </span>
        </div>
        <div className="space-y-3 text-xs sm:text-sm text-vachanText-body dark:text-gray-300 leading-relaxed">
          <p>
            {isEnglish ? (
              <>
                <strong className="text-forest dark:text-gold">Gujarati Holy Bible: </strong>
                Indian Revised Version (IRV) Gujarati — all 66 canonical books, 1,189 chapters, and 31,104 verses. Provided by <strong>Free Bibles India</strong> under the Creative Commons Attribution-ShareAlike 4.0 International License (CC BY-SA 4.0).
              </>
            ) : (
              <>
                <strong className="text-forest dark:text-gold">ગુજરાતી પવિત્ર બાઇબલ: </strong>
                ઇન્ડિયન રિવાઇઝ્ડ વર્ઝન (IRV) ગુજરાતી અનુવાદ આધારિત છે. તમામ ૬૬ પુસ્તકો, ૧,૧૮૯ અધ્યાયો અને ૩૧,૧૦૪ કલમો સંપૂર્ણપણે ઉપલબ્ધ છે. આ સામગ્રી <strong>Free Bibles India</strong> દ્વારા ક્રિએટિવ કૉમન્સ એટ્રિબ્યુશન-શેરઅલાઈક 4.0 ઇન્ટરનેશનલ લાયસન્સ (CC BY-SA 4.0) હેઠળ પ્રાપ્ત થયેલ છે.
              </>
            )}
          </p>
          <p>
            {isEnglish ? (
              <>
                <strong className="text-forest dark:text-gold">English Holy Bible: </strong>
                King James Version (KJV 1611) — all 66 canonical books, 1,189 chapters, and 31,104 verses. Public Domain worldwide.
              </>
            ) : (
              <>
                <strong className="text-forest dark:text-gold">અંગ્રેજી પવિત્ર બાઇબલ: </strong>
                કિંગ જેમ્સ વર્ઝન (KJV) — તમામ ૬૬ પુસ્તકો, ૧,૧૮૯ અધ્યાયો અને ૩૧,૧૦૪ કલમો સાથે સંપૂર્ણપણે સાર્વજનિક ડોમેઇન (Public Domain) હેઠળ ઉપલબ્ધ.
              </>
            )}
          </p>
        </div>
        <p className="text-xs text-vachanText-muted dark:text-gray-400">
          {isEnglish
            ? '* This platform serves as an open, accessible digital space for worship, scripture reading, and spiritual study.'
            : '* આ વેબસાઇટ કોઈ ચોક્કસ ચર્ચ સંપ્રદાય કે સત્તાવાર મિશનરી સંસ્થા સાથે સંલગ્ન હોવાનો દાવો કરતી નથી, પરંતુ તમામ ખ્રિસ્તીઓ અને જિજ્ઞાસુઓ માટે એક ખુલ્લું આત્મિક પ્લેટફોર્મ છે.'}
        </p>
      </div>

      {/* Contact Form UI */}
      <div className="rounded-3xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border p-6 sm:p-10 shadow-card space-y-6">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold text-forest-deep dark:text-ivory">
            {isEnglish ? 'Contact & Feedback' : 'સંપર્ક અને પ્રતિસાદ (Contact & Feedback)'}
          </h2>
          <p className="text-xs sm:text-sm text-vachanText-body dark:text-gray-400">
            {isEnglish
              ? 'Please submit your encouragement, questions, or suggestions below.'
              : 'તમારા સૂચનો, પ્રશ્નો અથવા સુધારા જણાવવા માટે નીચેનું ફોર્મ ભરો.'}
          </p>
        </div>

        {submitted ? (
          <div className="p-6 rounded-2xl bg-forest/10 dark:bg-darkBg border border-forest/20 text-center space-y-2">
            <CheckCircle2 className="w-8 h-8 text-forest dark:text-gold mx-auto" />
            <h4 className="text-base font-bold text-forest-deep dark:text-ivory">
              {isEnglish ? 'Thank you! Your message has been received.' : 'આભાર! તમારો સંદેશ સ્વીકારવામાં આવ્યો છે.'}
            </h4>
            <p className="text-xs text-vachanText-secondary dark:text-gray-400">
              {isEnglish
                ? 'We will get back to you shortly. May God bless you abundantly.'
                : 'અમે ટૂંક સમયમાં તમારો સંપર્ક કરીશું. પ્રભુ તમને આશીર્વાદ આપે.'}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-vachanText-main dark:text-gray-300 mb-1">
                  {isEnglish ? 'Your Name:' : 'તમારું નામ:'}
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder={isEnglish ? 'Enter your name' : 'નામ લખો'}
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-200/70 dark:border-darkBg-border bg-slate-50 dark:bg-darkBg text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-gold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-vachanText-main dark:text-gray-300 mb-1">
                  {isEnglish ? 'Email Address:' : 'ઈમેઇલ સરનામું:'}
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="your.email@example.com"
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-200/70 dark:border-darkBg-border bg-slate-50 dark:bg-darkBg text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-gold"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-vachanText-main dark:text-gray-300 mb-1">
                {isEnglish ? 'Message or Encouragement:' : 'સંદેશ અથવા પ્રતિસાદ:'}
              </label>
              <textarea
                required
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder={isEnglish ? 'Write your message or prayer note here...' : 'તમારો સંદેશ અહીં લખો...'}
                className="w-full p-4 rounded-xl border border-stone-200/70 dark:border-darkBg-border bg-slate-50 dark:bg-darkBg text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-gold"
              />
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto justify-center px-6 py-3 rounded-xl bg-forest dark:bg-forest-light text-ivory text-xs sm:text-sm font-bold hover:brightness-110 transition-all shadow-sm flex items-center gap-2 border border-gold/30"
            >
              <Send className="w-4 h-4 text-gold" />
              <span>{isEnglish ? 'Send Message' : 'સંદેશ મોકલો'}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
