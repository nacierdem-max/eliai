'use client';
import React, { useState, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, Search, ChevronDown, Copy, Check, Zap, Users, AlertTriangle, FolderKanban, LogIn } from 'lucide-react';
import AppLogo from '@/components/ui/AppLogo';
import DepartmentBadge from '@/components/ui/DepartmentBadge';
import { PERSONS, type Person } from '@/data/mockData';
import Icon from '@/components/ui/AppIcon';


interface LoginFormData {
  email: string;
  password: string;
  rememberMe: boolean;
  year: string;
}

const DEMO_CREDENTIALS = [
  { role: 'Ar-Ge Direktörü', name: 'Derya Koç', email: 'derya.koc@eliar.com.tr', password: 'EliarArGe2026!', personId: 'p-001' },
  { role: 'Departman Lideri', name: 'Aytem Çelik', email: 'aytem.celik@eliar.com.tr', password: 'EliarYazilim26!', personId: 'p-017' },
  { role: 'Proje Yöneticisi', name: 'Hande Koç', email: 'hande.koc@eliar.com.tr', password: 'EliarUrun2026!', personId: 'p-076' },
  { role: 'Test Mühendisi', name: 'Mehmet Tan', email: 'mehmet.tan@eliar.com.tr', password: 'EliarTest2026!', personId: 'p-040' },
];

export default function LoginPageClient() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [userSearchQuery, setUserSearchQuery] = useState('');
  const [selectedPerson, setSelectedPerson] = useState<Person | null>(PERSONS[0]);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [loginError, setLoginError] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  const { register, handleSubmit, setValue, formState: { errors } } = useForm<LoginFormData>({
    defaultValues: {
      email: 'derya.koc@eliar.com.tr',
      password: '',
      rememberMe: true,
      year: '2026',
    },
  });

  const filteredPersons = PERSONS.filter(p =>
    p.name.toLowerCase().includes(userSearchQuery.toLowerCase()) ||
    p.department.toLowerCase().includes(userSearchQuery.toLowerCase()) ||
    p.title.toLowerCase().includes(userSearchQuery.toLowerCase())
  ).slice(0, 12);

  const handlePersonSelect = (person: Person) => {
    setSelectedPerson(person);
    setValue('email', person.email);
    setUserDropdownOpen(false);
    setUserSearchQuery('');
  };

  const handleCredentialFill = (cred: typeof DEMO_CREDENTIALS[0]) => {
    const person = PERSONS.find(p => p.id === cred.personId);
    if (person) {
      setSelectedPerson(person);
      setValue('email', cred.email);
      setValue('password', cred.password);
    }
  };

  const handleCopy = (text: string, fieldId: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldId);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const onSubmit = async (data: LoginFormData) => {
    setLoginError('');
    setIsLoading(true);
    // BACKEND INTEGRATION POINT: POST /api/auth/login with { email, password, year }
    await new Promise(resolve => setTimeout(resolve, 1200));
    const validCred = DEMO_CREDENTIALS.find(c => c.email === data.email && c.password === data.password);
    if (validCred) {
      router.push('/dashboard');
    } else {
      setLoginError('Geçersiz kimlik bilgileri — aşağıdaki demo hesaplardan birini kullanın.');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left Brand Panel */}
      <div className="hidden lg:flex lg:w-[480px] xl:w-[560px] flex-col relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0a0c12 0%, #0d1526 50%, #111a2e 100%)' }}
      >
        {/* Circuit grid background */}
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(var(--primary) 1px, transparent 1px),
              linear-gradient(90deg, var(--primary) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
          }}
        />
        <div className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `radial-gradient(circle at 50% 50%, var(--primary) 1px, transparent 1px)`,
            backgroundSize: '80px 80px',
          }}
        />

        <div className="relative z-10 flex flex-col h-full p-10">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <AppLogo size={44} />
            <div>
              <h1 className="text-xl font-bold text-white tracking-tight">EliarArGe</h1>
              <p className="text-xs text-blue-400 font-medium">Eliar Elektrik A.Ş.</p>
            </div>
          </div>

          {/* Main copy */}
          <div className="mt-auto mb-auto pt-20">
            <div className="inline-flex items-center gap-2 bg-primary/20 text-primary text-xs font-semibold px-3 py-1.5 rounded-full mb-6 border border-primary/30">
              <Zap size={12} />
              100 Kişilik Akıllı Ar-Ge Platformu
            </div>
            <h2 className="text-4xl font-bold text-white leading-tight mb-4">
              Tüm Ar-Ge<br />
              <span className="text-primary">Operasyonunuz</span><br />
              Tek Ekranda
            </h2>
            <p className="text-secondary-foreground text-base leading-relaxed max-w-sm">
              Proje, görev, risk, dosya ve ekip yönetimini birbirine zincirlenmiş
              bir platformda yönetin. Her veri birbiriyle bağlantılı.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3 mt-auto">
            {[
              { icon: Users, label: 'Personel', value: '100', color: '#3b7dd8' },
              { icon: FolderKanban, label: 'Proje', value: '22', color: '#8b5cf6' },
              { icon: AlertTriangle, label: 'Açık Risk', value: '29', color: '#f97316' },
            ].map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={`stat-${stat.label}`} className="bg-white/5 border border-white/10 rounded-xl p-4 backdrop-blur-sm">
                  <Icon size={20} style={{ color: stat.color }} className="mb-2" />
                  <p className="text-2xl font-bold text-white tabular-nums">{stat.value}</p>
                  <p className="text-xs text-secondary-foreground mt-0.5">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="flex-1 flex flex-col justify-center items-center px-6 py-10 overflow-y-auto">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <AppLogo size={36} />
            <span className="font-bold text-lg text-foreground">EliarArGe</span>
          </div>

          <h2 className="text-2xl font-bold text-foreground mb-1">Sisteme Giriş</h2>
          <p className="text-muted-foreground text-sm mb-8">Ar-Ge yönetim platformuna hoş geldiniz.</p>

          {/* User Selector */}
          <div className="mb-5">
            <label className="block text-sm font-medium text-foreground mb-1.5">
              Kullanıcı Seç
            </label>
            <p className="text-xs text-muted-foreground mb-2">100 personelden birini seçin veya arayın</p>
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="w-full flex items-center gap-3 bg-input border border-border rounded-lg px-3 py-2.5 text-left hover:border-primary transition-all duration-150"
              >
                {selectedPerson ? (
                  <>
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
                      style={{
                        backgroundColor: '#3b7dd820',
                        color: '#3b7dd8',
                        border: '1.5px solid #3b7dd850',
                      }}
                    >
                      {selectedPerson.avatar.slice(0, 2)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-foreground truncate">{selectedPerson.name}</p>
                      <p className="text-xs text-muted-foreground truncate">{selectedPerson.title} · {selectedPerson.activeProjects} aktif proje</p>
                    </div>
                    <DepartmentBadge department={selectedPerson.department} size="sm" />
                  </>
                ) : (
                  <span className="text-muted-foreground text-sm">Kullanıcı seçin...</span>
                )}
                <ChevronDown size={16} className={`text-muted-foreground shrink-0 transition-transform duration-150 ${userDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {userDropdownOpen && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-card border border-border rounded-xl shadow-modal z-50 overflow-hidden animate-scale-in">
                  <div className="p-2 border-b border-border">
                    <div className="relative">
                      <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                      <input
                        type="text"
                        placeholder="İsim, departman, unvan..."
                        value={userSearchQuery}
                        onChange={(e) => setUserSearchQuery(e.target.value)}
                        className="w-full bg-muted border border-border rounded-lg pl-8 pr-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
                      />
                    </div>
                  </div>
                  <div className="max-h-60 overflow-y-auto">
                    {filteredPersons.length === 0 ? (
                      <p className="text-center text-muted-foreground text-sm py-6">Sonuç bulunamadı</p>
                    ) : (
                      filteredPersons.map((person) => (
                        <button
                          key={`person-opt-${person.id}`}
                          type="button"
                          onClick={() => handlePersonSelect(person)}
                          className={`w-full flex items-center gap-3 px-3 py-2.5 hover:bg-muted transition-all duration-100 text-left ${selectedPerson?.id === person.id ? 'bg-primary/10' : ''}`}
                        >
                          <div
                            className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
                            style={{ backgroundColor: '#3b7dd815', color: '#3b7dd8' }}
                          >
                            {person.avatar.slice(0, 2)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-foreground truncate">{person.name}</p>
                            <p className="text-xs text-muted-foreground truncate">{person.title}</p>
                          </div>
                          <DepartmentBadge department={person.department} size="sm" />
                        </button>
                      ))
                    )}
                  </div>
                  <div className="px-3 py-2 border-t border-border bg-muted/30">
                    <p className="text-xs text-muted-foreground">Toplam {PERSONS.length} personel · {filteredPersons.length} gösteriliyor</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                E-posta Adresi
              </label>
              <input
                type="email"
                {...register('email', {
                  required: 'E-posta zorunludur',
                  pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Geçerli bir e-posta girin' },
                })}
                className="input-base"
                placeholder="isim.soyisim@eliar.com.tr"
              />
              {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Şifre
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  {...register('password', {
                    required: 'Şifre zorunludur',
                    minLength: { value: 6, message: 'Şifre en az 6 karakter olmalı' },
                  })}
                  className="input-base pr-10"
                  placeholder="••••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password.message}</p>}
            </div>

            {/* Year selector */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Veri Dönemi
              </label>
              <p className="text-xs text-muted-foreground mb-2">Hangi yılın verileriyle çalışmak istiyorsunuz?</p>
              <select
                {...register('year')}
                className="input-base"
              >
                <option value="2024">2024 — Arşiv</option>
                <option value="2025">2025 — Geçen Yıl</option>
                <option value="2026">2026 — Aktif Dönem</option>
              </select>
            </div>

            {/* Remember me */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  {...register('rememberMe')}
                  className="w-4 h-4 rounded border-border bg-input text-primary focus:ring-primary/30"
                />
                <span className="text-sm text-muted-foreground">Beni hatırla</span>
              </label>
              <button type="button" className="text-sm text-primary hover:underline">
                Şifremi unuttum
              </button>
            </div>

            {/* Error */}
            {loginError && (
              <div className="bg-red-500/10 border border-red-500/30 rounded-lg px-4 py-3">
                <p className="text-red-400 text-sm">{loginError}</p>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white font-semibold py-3 rounded-lg transition-all duration-150 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
              style={{ minHeight: '48px' }}
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Giriş yapılıyor...</span>
                </>
              ) : (
                <>
                  <LogIn size={16} />
                  <span>Sisteme Giriş Yap</span>
                </>
              )}
            </button>
          </form>

          {/* Demo Credentials */}
          <div className="mt-6 bg-card border border-border rounded-xl overflow-hidden">
            <div className="px-4 py-3 border-b border-border bg-muted/30 flex items-center gap-2">
              <Zap size={14} className="text-primary" />
              <p className="text-sm font-semibold text-foreground">Demo Hesapları</p>
              <span className="ml-auto text-xs text-muted-foreground">Tıkla → Otomatik doldur</span>
            </div>
            <div className="divide-y divide-border">
              {DEMO_CREDENTIALS.map((cred, i) => (
                <div key={`cred-${cred.personId}`} className="flex items-center gap-3 px-4 py-3 hover:bg-muted/50 transition-all duration-100">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-xs font-semibold text-foreground">{cred.name}</span>
                      <span className="text-xs text-primary bg-primary/10 px-1.5 py-0.5 rounded">{cred.role}</span>
                    </div>
                    <p className="text-xs text-muted-foreground font-mono truncate">{cred.email}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleCopy(cred.email, `email-${i}`)}
                      className="p-1.5 rounded text-muted-foreground hover:text-foreground hover:bg-muted transition-all duration-100"
                      title="E-posta kopyala"
                    >
                      {copiedField === `email-${i}` ? <Check size={13} className="text-green-400" /> : <Copy size={13} />}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCredentialFill(cred)}
                      className="text-xs font-medium text-primary hover:text-primary/80 bg-primary/10 hover:bg-primary/20 px-2.5 py-1.5 rounded transition-all duration-100"
                    >
                      Kullan
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}