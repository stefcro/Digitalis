import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertContactSchema, type InsertContact } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Phone, Mail, MapPin, Send, Loader2 } from "lucide-react";

export default function ContactSection() {
  const { toast } = useToast();
  
  const form = useForm<InsertContact>({
    resolver: zodResolver(insertContactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      message: "",
    },
  });

  const contactMutation = useMutation({
    mutationFn: async (data: InsertContact) => {
      return await apiRequest("POST", "/api/contact", data);
    },
    onSuccess: async (response) => {
      const result = await response.json();
      toast({
        title: "Успешно!",
        description: result.message,
      });
      form.reset();
    },
    onError: async (error: any) => {
      let errorMessage = "Настана грешка при испраќањето. Ве молиме обидете се повторно.";
      
      if (error.message) {
        try {
          const errorData = JSON.parse(error.message.split(': ')[1]);
          if (errorData.message) {
            errorMessage = errorData.message;
          }
        } catch {
          // Keep default message
        }
      }
      
      toast({
        title: "Грешка",
        description: errorMessage,
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertContact) => {
    contactMutation.mutate(data);
  };

  return (
    <section id="контакт" className="py-20 bg-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Контактирајте не</h2>
          <p className="text-xl text-gray-300">
            Готови сме да го реализираме вашиот проект. Пишете ни и ќе ви одговориме брзо!
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="slide-up">
            <h3 className="text-2xl font-bold mb-6">Стапете во контакт</h3>
            
            <div className="space-y-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mr-4">
                  <Phone className="text-white" size={20} />
                </div>
                <div>
                  <p className="text-gray-300">Телефон</p>
                  <p className="text-xl font-semibold">+389 70 123 456</p>
                </div>
              </div>
              
              <div className="flex items-center">
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mr-4">
                  <Mail className="text-white" size={20} />
                </div>
                <div>
                  <p className="text-gray-300">Email</p>
                  <p className="text-xl font-semibold">info@digitaldizajn.mk</p>
                </div>
              </div>
              
              <div className="flex items-center">
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mr-4">
                  <MapPin className="text-white" size={20} />
                </div>
                <div>
                  <p className="text-gray-300">Локација</p>
                  <p className="text-xl font-semibold">Скопје, Македонија</p>
                </div>
              </div>
            </div>
            
            {/* Business meeting scene for trust */}
            <div className="mt-8">
              <img 
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300" 
                alt="Professional business consultation meeting" 
                className="w-full h-48 object-cover rounded-xl"
              />
            </div>
          </div>
          
          {/* Contact Form */}
          <div className="slide-up">
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <Label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                  Име и презиме *
                </Label>
                <Input
                  id="name"
                  {...form.register("name")}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-white placeholder-gray-400"
                  placeholder="Вашето име"
                />
                {form.formState.errors.name && (
                  <p className="text-red-400 text-sm mt-1">{form.formState.errors.name.message}</p>
                )}
              </div>
              
              <div>
                <Label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                  Email адреса *
                </Label>
                <Input
                  id="email"
                  type="email"
                  {...form.register("email")}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-white placeholder-gray-400"
                  placeholder="vashemail@primer.com"
                />
                {form.formState.errors.email && (
                  <p className="text-red-400 text-sm mt-1">{form.formState.errors.email.message}</p>
                )}
              </div>
              
              <div>
                <Label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">
                  Телефон
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  {...form.register("phone")}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-white placeholder-gray-400"
                  placeholder="+389 70 123 456"
                />
              </div>
              
              <div>
                <Label htmlFor="company" className="block text-sm font-medium text-gray-300 mb-2">
                  Компанија
                </Label>
                <Input
                  id="company"
                  {...form.register("company")}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-white placeholder-gray-400"
                  placeholder="Име на компанијата"
                />
              </div>
              
              <div>
                <Label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                  Порака *
                </Label>
                <Textarea
                  id="message"
                  rows={4}
                  {...form.register("message")}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-white placeholder-gray-400"
                  placeholder="Опишете го вашиот проект..."
                />
                {form.formState.errors.message && (
                  <p className="text-red-400 text-sm mt-1">{form.formState.errors.message.message}</p>
                )}
              </div>
              
              <Button 
                type="submit" 
                disabled={contactMutation.isPending}
                className="w-full bg-primary text-white px-8 py-4 rounded-lg font-semibold hover:bg-secondary transition-colors shadow-lg"
                size="lg"
              >
                {contactMutation.isPending ? (
                  <Loader2 className="mr-2 animate-spin" size={20} />
                ) : (
                  <Send className="mr-2" size={20} />
                )}
                {contactMutation.isPending ? "Се испраќа..." : "Испрати порака"}
              </Button>
              
              <p className="text-sm text-gray-400 text-center">
                * Задолжителни полиња. Ќе ви одговориме во рок од 24 часа.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
