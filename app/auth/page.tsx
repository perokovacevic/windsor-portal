'use client';

import { useState } from 'react';
import { supabase } from '../../lib/supabase';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import Link from 'next/link';

export default function AuthPage() {
  const [language, setLanguage] = useState<'en' | 'sr'>('en');
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    confirmPassword: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      if (isLogin) {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: formData.email,
          password: formData.password,
        });

        if (error) throw error;

        setMessage(language === 'en' ? 'Login successful! Redirecting...' : 'Успешна пријава! Преусмеравамо...');
        setTimeout(() => {
          window.location.href = '/dashboard';
        }, 1500);
      } else {
        if (formData.password !== formData.confirmPassword) {
          throw new Error(language === 'en' ? 'Passwords do not match' : 'Лозинке се не подударају');
        }

        const { data, error } = await supabase.auth.signUp({
          email: formData.email,
          password: formData.password,
        });

        if (error) throw error;

        if (data.user) {
          const { error: profileError } = await supabase
            .from('profiles')
            .insert([
              {
                id: data.user.id,
                name: formData.name,
                role: 'user'
              }
            ]);

          if (profileError) throw profileError;
        }

        setMessage(language === 'en' ? 'Account created! Please check your email to confirm.' : 'Налог направљен! Проверите имејл за потврду.');
      }
    } catch (error: any) {
      setMessage(error.message);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header language={language} />
      
      <section className="py-16">
        <div className="max-w-md mx-auto px-6">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {language === 'en' 
                  ? (isLogin ? 'Welcome Back' : 'Join Our Community') 
                  : (isLogin ? 'Добродошли назад' : 'Придружите се заједници')
                }
              </h1>
              <p className="text-gray-600">
                {language === 'en'
                  ? (isLogin ? 'Sign in to your account' : 'Create your account to start publishing')
                  : (isLogin ? 'Пријавите се на ваш налог' : 'Направите налог да почнете са објављивањем')
                }
              </p>
            </div>

            {message && (
              <div className={`mb-4 p-3 rounded-lg text-sm ${
                message.includes('successful') || message.includes('created') || message.includes('Успешна') || message.includes('направљен')
                  ? 'bg-green-100 text-green-700 border border-green-200'
                  : 'bg-red-100 text-red-700 border border-red-200'
              }`}>
                {message}
              </div>
            )}

            <form onSubmit={handleSubmit} id="auth-form" className="space-y-6">
              {!isLogin && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {language === 'en' ? 'Full Name' : 'Пуно име'}
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 text-sm"
                    required={!isLogin}
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {language === 'en' ? 'Email' : 'Имејл'}
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 text-sm"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {language === 'en' ? 'Password' : 'Лозинка'}
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 text-sm"
                  required
                />
              </div>

              {!isLogin && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {language === 'en' ? 'Confirm Password' : 'Потврди лозинку'}
                  </label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 text-sm"
                    required={!isLogin}
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gray-900 text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors cursor-pointer whitespace-nowrap disabled:opacity-50"
              >
                {loading ? (
                  <div className="flex items-center justify-center">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    {language === 'en' ? 'Please wait...' : 'Молимо сачекајте...'}
                  </div>
                ) : (
                  language === 'en' 
                    ? (isLogin ? 'Sign In' : 'Create Account')
                    : (isLogin ? 'Пријави се' : 'Направи налог')
                )}
              </button>
            </form>

            <div className="mt-6 text-center">
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="text-gray-600 hover:text-gray-900 cursor-pointer"
              >
                {language === 'en'
                  ? (isLogin ? "Don't have an account? Sign up" : "Already have an account? Sign in")
                  : (isLogin ? "Немате налог? Региструјте се" : "Већ имате налог? Пријавите се")
                }
              </button>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-200 text-center text-sm text-gray-600">
              <p>
                {language === 'en'
                  ? 'By continuing, you agree to our Terms of Service and Privacy Policy.'
                  : 'Настављањем се слажете са нашим условима коришћења и политиком приватности.'
                }
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer language={language} />
    </div>
  );
}