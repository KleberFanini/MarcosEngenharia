import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr'
import { LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-contato',
  standalone: false,
  templateUrl: './contato.html',
  styleUrl: './contato.css',
})
export class Contato {
contactForm: FormGroup;
  services = [
    { value: 'estrutural', label: 'Projeto Estrutural' },
    { value: 'eletrico', label: 'Projeto Elétrico' },
    { value: 'hidrossanitario', label: 'Projeto Hidrossanitário' },
    { value: 'gerenciamento', label: 'Gerenciamento de Obras' },
    { value: 'laudo', label: 'Laudos Técnicos' },
    { value: 'consultoria', label: 'Consultoria' },
  ];

  constructor(private fb: FormBuilder, private toastr: ToastrService) {
    this.contactForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      company: [''],
      service: ['', Validators.required],
      message: ['', [Validators.required, Validators.minLength(20)]],
      consent: [false, Validators.requiredTrue],
      files: [null]
    });
  }

  onSubmit(): void {
    if (this.contactForm.valid) {
      this.toastr.success('Entraremos em contato em breve.', 'Mensagem enviada!');
      this.contactForm.reset();
    } else {
      this.toastr.error('Preencha todos os campos obrigatórios.', 'Erro');
    }
  }

  onFileChange(event: any) {
    const files = event.target.files;
    this.contactForm.patchValue({ files });
  }
}
