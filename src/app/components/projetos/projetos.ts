import { Component } from '@angular/core';

interface ProjectStats {
  [key: string]: string;
}

interface Project {
  title: string;
  category: string;
  location: string;
  year: string;
  image: string;
  description: string;
  stats: ProjectStats;
}

@Component({
  selector: 'app-projetos',
  standalone: false,
  templateUrl: './projetos.html',
  styleUrl: './projetos.css',
})
export class Projetos {
  projetos: Project[] = [
    {
      title: 'Projeto 1',
      category: 'Estrutural',
      location: 'São Paulo',
      year: '2023',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop',
      description: 'Descrição do Projeto 1',
      stats: {
        area: "15.000m²", 
        leitos: "200"
      }
    },
    {
      title: 'Projeto 2',
      category: 'Estrutural',
      location: 'Rio de Janeiro',
      year: '2023',
      image: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=800&h=600&fit=crop',
      description: 'Descrição do Projeto 2',
      stats: {
        area: "45.000m²", 
        galpões: "8"
      }
    },
    // Adicione mais projetos conforme necessário
  ];

}
