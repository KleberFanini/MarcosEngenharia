import { Component } from '@angular/core';
import { LucideAngularModule, Target, Lightbulb, Shield, Award } from 'lucide-angular';

@Component({
  selector: 'app-about',
  standalone: false,
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  values = [
    {
      icon: Target,
      title: 'Precisão',
      description: 'Cálculos rigorosos e análises detalhadas em cada projeto'
    },
    {
      icon: Lightbulb,
      title: 'Inovação',
      description: 'Tecnologias modernas e soluções criativas para desafios complexos'
    },
    {
      icon: Shield,
      title: 'Segurança',
      description: 'Conformidade total com normas técnicas e legislação vigente'
    },
    {
      icon: Award,
      title: 'Excelência',
      description: 'Compromisso com qualidade e superação de expectativas'
    }
  ];

  milestones = [
    { year: '2008', event: 'Fundação da empresa com foco em projetos residenciais' },
    { year: '2013', event: 'Expansão para projetos comerciais e industriais' },
    { year: '2018', event: 'Certificação ISO 9001 e equipe de 20+ profissionais' },
    { year: '2024', event: 'Mais de 500 projetos entregues com excelência' }
  ];
}
