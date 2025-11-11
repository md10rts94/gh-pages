import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { useToast } from '../hooks/use-toast';
import * as LucideIcons from 'lucide-react';
import { mockData } from '../mock';

const Home = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast({
      title: "Mensagem enviada!",
      description: "Entraremos em contato em breve.",
    });
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const scrollToContact = () => {
    document.getElementById('contato').scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToMethod = () => {
    document.getElementById('metodo').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 w-full bg-white/95 backdrop-blur-sm border-b border-neutral-200 z-50">
        <nav className="container mx-auto px-6 py-4 flex items-center justify-between">
          <img src={mockData.company.logo} alt="WeBrand" className="h-8" />
          <div className="hidden md:flex items-center gap-8">
            <a href="#sobre" className="text-sm font-medium text-neutral-700 hover:text-[#D4956C] transition-colors">Sobre</a>
            <a href="#metodo" className="text-sm font-medium text-neutral-700 hover:text-[#D4956C] transition-colors">Método MARCA</a>
            <a href="#servicos" className="text-sm font-medium text-neutral-700 hover:text-[#D4956C] transition-colors">Serviços</a>
            <a href="#diferenciais" className="text-sm font-medium text-neutral-700 hover:text-[#D4956C] transition-colors">Diferenciais</a>
            <a href="#faq" className="text-sm font-medium text-neutral-700 hover:text-[#D4956C] transition-colors">FAQ</a>
            <Button onClick={scrollToContact} className="bg-[#D4956C] hover:bg-[#C17D54] text-white">
              Contato
            </Button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center space-y-6">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-neutral-900 leading-tight">
              {mockData.hero.title}
            </h1>
            <p className="text-lg md:text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
              {mockData.hero.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6">
              <Button onClick={scrollToContact} size="lg" className="bg-[#D4956C] hover:bg-[#C17D54] text-white px-8 py-6 text-lg">
                {mockData.hero.cta}
              </Button>
              <Button onClick={scrollToMethod} size="lg" variant="outline" className="border-[#D4956C] text-[#D4956C] hover:bg-[#D4956C] hover:text-white px-8 py-6 text-lg">
                {mockData.hero.ctaSecondary}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="py-20 px-6 bg-neutral-50">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-6">
                {mockData.about.title}
              </h2>
              <p className="text-lg text-neutral-600 leading-relaxed mb-6">
                {mockData.about.description}
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="mt-1 p-2 bg-[#D4956C]/10 rounded-lg">
                    <LucideIcons.Target className="w-5 h-5 text-[#D4956C]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-neutral-900 mb-1">Missão</h3>
                    <p className="text-neutral-600">{mockData.about.mission}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 p-2 bg-[#D4956C]/10 rounded-lg">
                    <LucideIcons.Eye className="w-5 h-5 text-[#D4956C]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-neutral-900 mb-1">Visão</h3>
                    <p className="text-neutral-600">{mockData.about.vision}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-[#D4956C]/10 rounded-2xl flex items-center justify-center">
                <img src={mockData.company.logoSymbol} alt="WeBrand Symbol" className="w-2/3 opacity-20" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Method MARCA Section */}
      <section id="metodo" className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
              {mockData.metodoMarca.title}
            </h2>
            <p className="text-lg text-neutral-600 max-w-3xl mx-auto">
              {mockData.metodoMarca.subtitle}
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mockData.metodoMarca.steps.map((step, index) => {
              const Icon = LucideIcons[step.icon.split('-').map((word, i) => i === 0 ? word.charAt(0).toUpperCase() + word.slice(1) : word.charAt(0).toUpperCase() + word.slice(1)).join('')];
              return (
                <Card key={index} className="border-neutral-200 hover:border-[#D4956C] transition-all duration-300 hover:shadow-lg">
                  <CardHeader>
                    <div className="w-12 h-12 bg-[#D4956C] text-white rounded-xl flex items-center justify-center text-2xl font-bold mb-4">
                      {step.letter}
                    </div>
                    <CardTitle className="text-xl text-neutral-900">{step.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-neutral-600 leading-relaxed">{step.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicos" className="py-20 px-6 bg-neutral-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-4">Nossos Serviços</h2>
            <p className="text-lg text-neutral-600">Soluções completas para transformar sua clínica em uma marca de autoridade</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockData.services.map((service, index) => {
              const iconName = service.icon.split('-').map((word, i) => 
                word.charAt(0).toUpperCase() + word.slice(1)
              ).join('');
              const Icon = LucideIcons[iconName];
              return (
                <Card key={index} className="border-neutral-200 hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <div className="w-12 h-12 bg-[#D4956C]/10 rounded-lg flex items-center justify-center mb-4">
                      {Icon && <Icon className="w-6 h-6 text-[#D4956C]" />}
                    </div>
                    <CardTitle className="text-lg text-neutral-900">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-neutral-600">{service.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Differentials Section */}
      <section id="diferenciais" className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-4">Nossos Diferenciais</h2>
            <p className="text-lg text-neutral-600">O que torna a WeBrand única no mercado</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {mockData.differentials.map((diff, index) => (
              <div key={index} className="text-center space-y-3">
                <div className="w-16 h-16 bg-[#D4956C]/10 rounded-2xl flex items-center justify-center mx-auto">
                  <LucideIcons.Sparkles className="w-8 h-8 text-[#D4956C]" />
                </div>
                <h3 className="text-xl font-semibold text-neutral-900">{diff.title}</h3>
                <p className="text-neutral-600">{diff.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 px-6 bg-neutral-50">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-4">Perguntas Frequentes</h2>
            <p className="text-lg text-neutral-600">Tire suas dúvidas sobre o Método MARCA</p>
          </div>
          <Accordion type="single" collapsible className="space-y-4">
            {mockData.faq.map((item, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="bg-white border border-neutral-200 rounded-lg px-6">
                <AccordionTrigger className="text-left font-semibold text-neutral-900 hover:text-[#D4956C]">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-neutral-600 leading-relaxed">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
              {mockData.contact.title}
            </h2>
            <p className="text-lg text-neutral-600">
              {mockData.contact.subtitle}
            </p>
          </div>
          <Card className="border-neutral-200 shadow-lg">
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nome Completo</Label>
                    <Input 
                      id="name" 
                      name="name" 
                      value={formData.name} 
                      onChange={handleChange} 
                      placeholder="Seu nome" 
                      required 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Telefone</Label>
                    <Input 
                      id="phone" 
                      name="phone" 
                      value={formData.phone} 
                      onChange={handleChange} 
                      placeholder="(11) 99999-9999" 
                      required 
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">E-mail</Label>
                  <Input 
                    id="email" 
                    name="email" 
                    type="email" 
                    value={formData.email} 
                    onChange={handleChange} 
                    placeholder="seu@email.com" 
                    required 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Mensagem</Label>
                  <Textarea 
                    id="message" 
                    name="message" 
                    value={formData.message} 
                    onChange={handleChange} 
                    placeholder="Conte-nos sobre sua clínica e seus objetivos" 
                    rows={5} 
                  />
                </div>
                <Button type="submit" size="lg" className="w-full bg-[#D4956C] hover:bg-[#C17D54] text-white">
                  Enviar Mensagem
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-neutral-900 text-white py-12 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <img src={mockData.company.logo} alt="WeBrand" className="h-8 mb-4 brightness-0 invert" />
              <p className="text-neutral-400">{mockData.company.tagline}</p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Contato</h3>
              <div className="space-y-2 text-neutral-400">
                <p>{mockData.contact.phone}</p>
                <p>{mockData.contact.email}</p>
                <p>{mockData.contact.instagram}</p>
              </div>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Links Rápidos</h3>
              <div className="space-y-2">
                <a href="#sobre" className="block text-neutral-400 hover:text-[#D4956C] transition-colors">Sobre</a>
                <a href="#metodo" className="block text-neutral-400 hover:text-[#D4956C] transition-colors">Método MARCA</a>
                <a href="#servicos" className="block text-neutral-400 hover:text-[#D4956C] transition-colors">Serviços</a>
                <a href="#contato" className="block text-neutral-400 hover:text-[#D4956C] transition-colors">Contato</a>
              </div>
            </div>
          </div>
          <div className="border-t border-neutral-800 pt-8 text-center text-neutral-400">
            <p>© 2025 WeBrand. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
