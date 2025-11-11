import { Component } from '@angular/core';
import {
  Building2,
  Zap,
  Droplets,
  ClipboardCheck,
  FileText,
  Wrench,
  ArrowRight,
} from 'lucide-angular';

@Component({
  selector: 'app-servicos',
  standalone: false,
  templateUrl: './servicos.html',
  styleUrl: './servicos.css',
})
export class Servicos {
  services = [
    {
      icon: Building2,
      title: 'Projetos Estruturais',
      description:
        'Dimensionamento completo de estruturas em concreto armado, metálicas e madeira.',
      features: [
        'Plantas estruturais',
        'Memória de cálculo',
        'Detalhamento de armaduras',
        'ART/RRT',
      ],
      highlight: true,
    },
    {
      icon: Zap,
      title: 'Projetos Elétricos',
      description:
        'Instalações elétricas prediais e industriais com eficiência e segurança.',
      features: [
        'Dimensionamento de cargas',
        'Quadros elétricos',
        'Iluminação',
        'SPDA',
      ],
      highlight: true,
    },
    {
      icon: Droplets,
      title: 'Projetos Hidrossanitários',
      description:
        'Sistemas de água fria, quente, esgoto, águas pluviais e combate a incêndio.',
      features: [
        'Água fria e quente',
        'Esgoto sanitário',
        'Águas pluviais',
        'Combate a incêndio',
      ],
      highlight: true,
    },
    {
      icon: ClipboardCheck,
      title: 'Gerenciamento de Obras',
      description:
        'Acompanhamento técnico e fiscalização para garantir qualidade e prazos.',
      features: [
        'Cronograma físico-financeiro',
        'Controle de qualidade',
        'Medições',
        'Relatórios técnicos',
      ],
      highlight: false,
    },
    {
      icon: FileText,
      title: 'Laudos Técnicos',
      description:
        'Vistorias e pareceres técnicos para avaliação de conformidade e patologias.',
      features: [
        'Vistoria cautelar',
        'Laudo de patologias',
        'Avaliação estrutural',
        'Perícia técnica',
      ],
      highlight: false,
    },
    {
      icon: Wrench,
      title: 'Consultoria Técnica',
      description:
        'Assessoria especializada para solução de problemas e otimização de projetos.',
      features: [
        'Análise de viabilidade',
        'Otimização de custos',
        'Adequação de normas',
        'Suporte técnico',
      ],
      highlight: false,
    },
  ];

  arrowIcon = ArrowRight;

}
