import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ArrayService } from '../services/array';

@Component({
  selector: 'app-array-one',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './array-one.html',
  styleUrl: './array-one.css'
})
export class ArrayOneComponent implements OnInit {
  distances: number[] = [];

  constructor(private arrayService: ArrayService) {}

  ngOnInit(): void {
    this.distances = this.arrayService.calculateFreeFallDistances();
  }
}