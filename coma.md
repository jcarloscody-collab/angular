
## selector por meio de Diretiva
 ```
@Component({
    selector: '[myFirst]',
})

<div myFirst></>
 ```


## Angular Material Design
- ng add @angular/material

```

```


## Data Binding
- String Interpolation
- 


## String Interpolation
```
{{ variavel }}

variavel = ""

<input [value]="variavel">
```

## Property Binding: 
Permite a atualização dinâmica das propriedades de elementos HTML com base em valores na classe do componente. a passagem de valor é feita da direita para esquerda, ou seja, o valor é passado da variável para o atributo e não do atributo para a variável, é one data biding.

```
<input [value]="variavel"/>
```

## Event Binding: 
Permite a resposta a eventos do usuário, como cliques ou teclas pressionadas, executando ações específicas definidas no componente. não precisamos colocar o on, como onclick - click

```
<button (click)="metodo($event)" ></button>
metodo(param: any){}
```

## Event Binding com Property Binding (Two Way Data Binding)

```
<input (input) = "variavel = $event.target.value" [value]="variavel">
```


## Two Way Data Binding com ngModel: 
Permite a sincronização bidirecional de dados entre o template HTML e a classe do componente, garantindo uma atualização instantânea de ambas as fontes de dados.

deve importar o modulo FormsModule. este modulo possui diversas diretivas como ngModel, ngModelChange

```
<input [(ngModel)]="variavel" name="anyName">
``` 

# LifeCycle Hooks
- ngOnInit
- ngOnChanges
- ngAfterContentInit
- ngAfterViewInit
- ngOnDestroy


# Servico

```
@Injectable()
export class Service1 {

}
```
# Diretivas
- De atributo: realiza mudança em objetos já existentes
- Estruturais: acrescentam ou removem objetos do dom
- imports: FormsModule
 

### NgStyle e NgClass (Diretivas):
Diretivas que possibilitam a aplicação dinâmica de estilos e classes CSS aos elementos HTML com base em valores na classe do componente.

Precisa do CommonModule

```
<h1 [ngStyle]="{ 'font-size': varivael}">
```


```
<h1 [ngClass]="{ 'nome-classe': variavel-bool}">
```


### NgIf (Diretiva Estrutural): 

Diretivas do Angular que permitem a renderização condicional de elementos e a adição dinâmica de classes CSS com base em condições.

```
<p *ngIf="variavel-bool">

<p *ngIf="false; else meuTemplate">

<ng-template #meutTemplate>
    <h1>asd</h1>
</ng-template>
```

```
<ng-container *ngIf="variavel-bool; then meuTemplate; else meuOutroTemplate" />

<ng-template #meutTemplate>
    <h1>asd</h1>
</ng-template>
<ng-template #meuOutroTemplate>
    <h1>asd</h1>
</ng-template>

```


### NgFor (Diretiva  Estrutural): 
Diretiva utilizada para iterar sobre uma coleção de dados, criando um elemento no DOM para cada item da coleção. Essencial para a renderização dinâmica de listas e elementos repetitivos no template HTML.

```
*ngFor="let p of persons; let i = index;"
```

### NgSwitch (Diretivas):
```
<section [ngSwitch]="variavel">
    <button *ngSwitchCase="'button'">
    <checkbox *ngSwitchCase="'checkbox'">
</section>
```


### NgTemplate
vai aparecer apenas os componentes internos. muito usado dentro do ngfor/switch  

```
 <h1 *ngIf="enable else mytemnpltate">Enabled</h1>

 <ng-template #mytemnpltate>
    <h1>inside</h1>
 </ng-template>
```


### NgContainer
serve para construção de condicionais onde ele vai tirar da estrutura elementos que nao atendem. parecido com o template

```
 <ng-container *ngFor="let user of users">
    <li *ngIf="user.role=='admin'">
        {{user.login}}
    </li>
 </ng-container>
```

### NgContent


```
Compoenente Main
<app-componente-secundary>
    Conteúdo vai aparecer onde tem o ng-content
</app-componente-secundary>

Compoenente Secundary
 <div>
    <ng-content><ng-content>
 </div>
```



## @Input (Decorator): 
Permite a comunicação entre componentes pais e filhos, enviando dados do componente pai para o componente filho.

```
@Input() variavel: string = ''
@Input({required: true, alias: 'alias'}) variavel: string = ''

<app-criado [variavel]="variavel-do-pai">

variavel-do-pai = "as"
```

## @Output (Decorator): 
Habilita a comunicação entre componentes filhos e pais, permitindo que os componentes filhos enviem dados de volta ao componente pai.

```
@Output() variavelEmitter = new EventEmitter<type>()

variavelEmitter.emit(value)

<app-personalizado (variavelEmitter)="metodo($event)">

usar o get/set com o @Input
```

## Template Variable
é necessário o ngModel para ativar o changeDetection do angular.
```
<input #meuInp ngModel>

<p>{{meuInp.value}}</p>

<app-personali #meuAppPer></app-personali>

<button (click)="meuAppPer.show()">
```




## Comentário
//@ts-ignore

## ::ng-deep
vai ajudar a acessar classes css dos componentes filhos que usamos nos componentes pais. não é aconselhavel pq fura o view encapsulation

## :host
 vai ficar restrito ao view encapsulation de quem usa o ::ng-deep

 ```
:host ::ng-deep .class {}
```

## View Encapsulation None
remove a encapsulação do componente, o estilo dele se torna global como styles.scss

## View Encapsulation Emulated
vem por default. o view encapsulation é restrito. a folha de estilo não vaza para fora, não afeta outros componentes, mas é afetado pelo global.

## View Encapsulation ShadowDom
a folha de estilo global não afeta ele e nem a dele afeta a outros.




## Attribute Binding: 
Possibilita a manipulação dinâmica dos atributos de elementos HTML, permitindo a adaptação do comportamento da interface do usuário conforme necessário.

```
<button [attr.title]="variavel" >
```

## Style Binding: 
Permite a aplicação dinâmica de estilos CSS aos elementos HTML com base em valores na classe do componente.

```
<p [style.background-color]="variavel">
variavel= 'red'
```

## Class Binding: 
Facilita a adição dinâmica de classes CSS aos elementos HTML, proporcionando flexibilidade na estilização da interface do usuário.

```
<p [class.nome-classe]="variavel-bool">
variavel-bool = true
<p [class]="{'class1':bool, 'class2':bool}">
```






## Pipes: 
Introduz a utilização de pipes no Angular, que são transformadores de dados utilizados para formatar e manipular valores exibidos no template HTML.

```
{{value | uppercase}}


@Pipe({name: 'nome'})
classe implementa PipeTransform
```


## View Child
vai ajudar a pegar a instancia do elemento html do nosso template .
A instancia do viewChild no lifecicly do ngAfterViewInit, salvo se vc colocar o static como true, isto serve apenas para elementos totalmente statics, se colocar alguma diretiva como o ngIf deixa de ser static.

```
<input #meuInp ngModel>

@ViewChild('meuInp') meuInpEl: ElementRef<HTMLInputElement>;

@ViewChild('filhoCom') filhoComEl: FilhoComponente;
```

## View Children
Com este vc pode pegar vários elementos

```
<input #meuInp ngModel>

@ViewChildren('meuInp') meuInpEl: QueryList<ElementRef<HTMLInputElement>>;
```

## Diretiva
```
@Directive({selector: '[appNome]'})
classe {
    @HostBinding('propriedade') //altera atributos/propriedades
    variavel = valor

    @HostBinding('style.background-color') 
    bgColor = 'red'

    @HostListener('evento', ['$event']) //fica ouvindo o evento. se ligue que os nomes de eventos no angular nao tem o 'on'
    metodo(param: Type){}

    @HostListener('keyup', ['$event']) 
    onMouseOverrr(event: KeyboardEvent){
        //converte para o HTMLelement
    }

    @Input() appNome = ''
    @Input() exemplo2 = ''
}

<p appNome="valor" exemplo2="val"></p>
```


## ElementRef
Ele vai encapsular um elemento html e vamos ter acesso direto a ele. como o elementRef ele vai buscar o elemento apenas daquele componente. vc so nao consegue pegar o getElementbyId

```
constructor(private readonly _elRef: ElementRef){}

this._elRef.nativeElement.querySelector('#id') as HTML
```

CUIDADO COM XSS Cross-Site Scripting: ataque de código malicioso sendo injetado em sites
por isto use o RENDER2

### Renderer 2
```
constructor(private readonly _rend2: Renderer2){}

this._rend2.createElement('div')

```


# Roteamento Standalone

```
Routes = [
  {path: 'primeiro', component: PrimeiroComponent}
]
```

- RouterOutlet: fica escutando a url e quando for ativado ele é chamdao, PRECISA DO MODULO RouterOutlet, 
- RouterLink: direciona para a rota. importar o modulo RouterLink
```
<app-comp routerLink="/primeiro">
<router-outlet>
```

- RouterLinkActive: serve para aplicar ou nao uma classe conforme a rota. importar o módulo
```
<div routerLinkActive="classe-css"> </div>

<div #templateVariableDiv="routerLinkActive">
  {{templateVariableDiv.isActive}}
</div>

```


- routerLinkActiveOptions: pega a rota exata
```
<div routerLinkActive="classe-css" [routerLinkActiveOptions]="{exact: true}"> </div>
```

- Lazy Loading Rotas
```
Routes = [
  {path: 'base', loadComponent: ()=> import('path').then(m=>m.BaseCompoente)}
]
```

- wild card: pag nao encontrada. deve colocar no final no array das rotas.
```
{
        path: '**',
        title: 'Página não Encontrada',
        component: PaginaNaoEncontradaComponent,
    }
```

- Nesting Routes: para rotas filhas. 
```
Routes = [
  {
        path: 'componentes/primeiro',
        title: 'Primeiro',
        loadChildren: () => import('./components/primeiro/primeiro.routes').then(m => m.PrimeiroRoutes),
    }
] 

export const PrimeiroRoutes: Routes = [
    {
        path: '',
        component: PrimeiroComponent,
        children: [
            {
                path: '',
                title: 'Filho A',
                component: FilhoAComponent,
            }
        ],
    }
];

```


# Roteamento Dinâmico com RouterLink e @Input
- params: localhost:4200/users/1/post
- query string: localhost:4200/users?nome=Fdd&idade=10
- property data: passagem de valores estático
### params
```
Routes = [
    {
        path: 'posts/:userId',
        component: PostsComponent
    }
]

private _userId: string = ''

@Input() set userId (value: string){  +++ withcomponentinputbinding -> a partir da v16
    this._userId = value
}

<div [routerLink]="['/posts', valueId]">
```

- pegar o valor da rota pai, use o ActivatedRoute
```
private readonly _activatedRoute = inject(ActivatedRoute)

this._activatedRoute.parent?.params.subscribe(value => {

})
```

### querystrings

```
<div routerLink="/comp1" [queryParams]="[nome: 'Fel', idade: 12]">

--------

providerRouter(routes, withCompoenentInputBindign())// só a partir da v16

-------------------------

@Input() set userId (value: string){ 
    this._userId = value
}

private readonly _activatedRoute = inject(ActivatedRoute)

this._activatedRoute.queryParams.subscribe(value => {
})

```

- preservar a query string

```
<div routerLink="/comp1"  queryParamsHandling="preserve">

<div routerLink="/comp1" [queryParams]="[nome: 'Fel', idade: 12]" queryParamsHandling="merge">
```

### property Data 
- não é visível ao usuário
- fica na aplicação
- valor estático
```
Routes = [
    {
        path: 'c1',
        component: Conmp,
        data: {
            role: 'user'
        }
    }
]

@Input() set role(value: string){}

private readonly _act = inject(ActivatedRoute)

this._act.snapshot.data
```

### Diretiva RouterLink x Service Router x Service ActivatedRouter
![alt text](routerLink.png)
![alt text](actRouter.png)
![alt text](router.png)

### Service Router
```
private readonly _router = inject(Router)

private readonly _actiRoute = inject(ActivatedRoute)

this._router.navigate('initial')

this._router.navigate('child', {relativeTo: _actiRoute})

this._router.navigate('child', {queryParams: {
    isActive: true,
    isAdmin: false
}})


---------- Recuperar o queryparam use  o ActivatedRoute
```



# Guards
- CanActivate
- CanActivateChild
- CanDeactivate
- é disparado quando se faz a navegação. 

```

export const authGuard = (): CanActivateFn => {
    return ():MaybeAsync<GuardResult> => {
        return true;
    }
}

export const scopesGuard = (scope: string): CanActivateFn => {
    return ():MaybeAsync<GuardResult> => {
        return true;
    }
}

export const loggout = (scope: string): CanDeactivateFn => {
    return ():MaybeAsync<GuardResult> => {
        return true;
    }
}

Routes = [
    {
        path: 'path',
        component: Comp,
        canActivate: [
            authGuard(),
            scopesGuard('dash')
        ] // atenção!! executa de trás para frente,
        canActivateChild: [
            authGuard(), //vai chamar para cada navegação filho
        ],
        canDeactivated: [
            loggout(),
        ]
    }
]
```




# Resolver
- uma lógica que vai ser executada quando fizer uma navegacao tbm e serve para pegar dados e enviar para o componente que vai ser carregado na rota que estou especificando para carregar.

```

export const generalInfosResolver: ResolveFn<any> = () => {
    // chamadas de servicos e retorno de dados
}

Routes = [
    {
        path: 'path',
        component: Comp,
        canActivate: [
            authGuard(),
            scopesGuard('dash')
        ] 
        canActivateChild: [
            authGuard(),
        ],
        resolver:{
            generalInfos: generalInfosResolver
        }
    }
]


-------------------

private readonly _activatedRoute = inject(ActivatedRoute)

this._activatedRoute.data.subscribe(value => {

})

```


# Reactive Forms
- módulo ReactiveFormsModule
## FormControl
- Usando um apenas control
  - updateOn: change, blur, submit
```
nome = new FormControl({
    value: 'valor inicial',
    disabled: false
}, {
    nonNullable: true,
    validators: [Validators.required, invalidText('fe')],
    updateOn: 'change',
});

this.nome.setValue('')
this.nome.enable()
this.nome.disable()
this.nome.reset('value se quiser')
this.nome.valueChanges.subscribe( result => {})
this.nome.statusChanges.subscribe(rsult => {})

------------

export function invalidText(value: string): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
        const has = control.value.includes(value);
        return has ? {invalidTXT: 'possui txt inválido'} : null;
    }
}
-------------------
<input type="text" [formControl]="nome" (input)="metodoMudanca($event)">

<p> {{nome.value}}
<p> {{nome.valid}}
<p *ngIf="nome.has('required')"> Error </p>
<p *ngIf="nome.has('invalidTXT')"> Error </p>
```
- Async Validator

```
@Injectable ({providedIn: 'root'})
export class Uniq implements AsyncValidator {
    validate(){}
}

---------------

nome = new FormControl({
    value: 'valor inicial',
    disabled: false
}, {
    nonNullable: true,
    asyncValidators:[
        this._uniq.validate.bind(this._uniq)
    ],

    updateOn: 'blur',
});
```


## FormGroup
- um conjunto de formControl

```

pessoaForm = new FormaGroup({
    nome: new FormControl('', [Validators.required]),
    endereco: new FormGroup({
        rua: new FormControl('', [Validators.required]),
    })
})

this.pessoaForm.get('nome')

----------------------

<form [formGroup]="pessoaForm" (ngSubmit)="metodo()">
    <input formControlName="nome">
    <p *ngIf="pessoaForm.get('nome')?.hasError('required')">

    <div formGroupName="endereco">
        <input formControlName="rua">
        <p *ngIf="pessoaForm.get('endereco')?.get('rua')?.hasError('required')">
    </div>

</form>

```


## FormArray
```
musicasForm = new FormGroup({
    musicas: new FormArray([
        new FormControl('', [Validators.required])
    ])
})


-------------------
<form [formGroup]="musicasForm">
    <div formArrayName="musicas">
        <div *ngFor="let musica of musicasForm.get('musicas).controls ">
            <label [for]="'musica-'+ i"> musica
            <input type="text" [id]="'musica-' + i" [formControlName]="i">
        </div>
    </div>
</form>
```
## FormBuilder
```
constructor (private fb: FormBuilder){}

-----------------------------------------------

```


# CORS
- Proteje as aplicações. quando temos chamadas de dominios que não sao aceitáveis, eles são bloqueados. o backend terá uma lista de dominios que ele confia; a configuracao do cors fica no back
- request holding: esperando
- request pre-flight: pré-voo,   
  - origin: vai ter o dominio de origem da request
  - access-control-request-method: vai dizer qual é o método http que vai ser executado na request original. put, post, get
  - access-control-request-headers: vai conter a lista de headers que foram criados manualmente. "Access-Control-Request-Headers: content-type, x-auth-custom"
- response pre-flight
  - Access-Control-Allow-Origin: vai indicar qual origem é aecita. ex: 
    - Access-Control-Allow-Origin:http://localhost:2000
    - Access-Control-Allow-Origin: *
    - Access-Control-Allow-Origin: null
  - Access-Control-Allow-Methods: retorna uma lista de métodos que podem ser executado na aplicaçao. put, get...
  - Access-Control-Allow-heads: vai conter a lista de headers que foram criados manualmente que sao aceitos.
  - Access-control-allow-credential: vai dizer se nos headers da request pode conter headers de authorization
- o browser guarda em cache as request de cors. o browser vai guardar em cache a origem válida. após algumas chamadas em cache, ele faz uma chamada de pre-flight para validar se aquela origem continua válida.
- 