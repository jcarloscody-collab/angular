import { Component, OnDestroy, OnInit } from '@angular/core';
import { UsersService } from '../services/users.service';
import { IUserResponse } from '../interfaces/user-response.interface';
import { Observable, Subscribable, Subscription } from 'rxjs';

@Component({
  selector: 'app-pipe-texto',
  templateUrl: './pipe-texto.component.html',
  styleUrl: './pipe-texto.component.scss'
})
export class PipeTextoComponent implements OnInit, OnDestroy{
  
  constructor(private readonly _uS: UsersService){}
 
  pessoa = {
    nome: 'asd',
    idade: 27,
    status: 1,
    dataUTCString: '2023-10-21T21:00:00.000Z',
    dataObjeto: new Date('2023-10-21T21:00:00.000Z'),
    decimal1: 12.2,
    decimal2: 33.7,
    moeda1: 1200.99,
    moeda2: 33.7
  }

  user: IUserResponse = {} as IUserResponse
  userSubs: Subscription | undefined;

  user$!: Observable<IUserResponse> 
  userAll$!: Observable<IUserResponse[]> 

  ngOnInit() {
  this.userSubs =  this._uS.getUserById(1).subscribe((response)=>{this.user=response})

  this.user$ =  this._uS.getUserById(1)

    console.log(this.user)
  }

  des(){
    console.log('DES')
    this.userSubs?.unsubscribe()
  }

  get(param: number){
    this.user$ =  this._uS.getUserById(param)
  }

   getList(){
    this.userAll$ =  this._uS.getUserAll()
  }

   ngOnDestroy() {
    this.userSubs?.unsubscribe()
  }

}
