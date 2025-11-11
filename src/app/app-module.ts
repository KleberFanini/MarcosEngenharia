import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Index } from './pages/index/index';
import { Footer } from './components/footer/footer';
import { Navbar } from './components/navbar/navbar';
import { Header } from './components/header/header';
import { About } from './components/about/about';
import { LucideAngularModule, Target, Lightbulb, Shield, Award, Building2, Zap, Droplets, ClipboardCheck, FileText, Wrench, ArrowRight, MapPin, Calendar, ExternalLink, Phone, Mail, Upload, Linkedin, Instagram, Facebook } from 'lucide-angular';
import { Servicos } from './components/servicos/servicos';
import { Projetos } from './components/projetos/projetos';
import { Contato } from './components/contato/contato';
import { ToastrModule } from 'ngx-toastr';  

@NgModule({
  declarations: [
    App,
    Index,
    Footer,
    Navbar,
    Header,
    About,
    Servicos,
    Projetos,
    Contato
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ToastrModule.forRoot(),
    LucideAngularModule.pick({ Target, Lightbulb, Shield, Award, Building2, Zap, Droplets, ClipboardCheck, FileText, Wrench, ArrowRight, MapPin, Calendar, ExternalLink, Phone, Mail, Upload, Linkedin, Instagram, Facebook })
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
