## NVM
instalação: https://github.com/coreybutler/nvm-windows/releases
nvm list
nvm install versao
nvm use versao

josue.c.silva@bradesco.com.br





NODE = servidor, ambiente js, usa a engine v8 para executar js na maquina
NPM = gestor de pacotes
AngularCLI = ferramenta de comando de linha para angular

## extensões
- Angular generator
- Angular language service
- material icon theme
- 


localhost:4200


## Compatilibidade de versoes
- nodejs x npm x angularcli

## Ng
- ferramenta do angular que ajuda na criação dos componentes, diretivas...

## Criação de projeto angular
- 1 maneira angular/cli
  - npm install -g @angular/cli
  - npm install -g @angular/cli@19
  - npm uninstall -g @angular/cli
  - ng new projeto
  - ng new projeto --ssr=false --style=scss
  - ng serve
  - ng g c card
  - ng g c inline --inline-template
  - ng g c inline --inline-style
  - ng g pipe nome
  - ng g m nome
- 2 maneira por npx do npm
  - npx @angular/cli new projeto : o npx não instala de forma global na máquina, temporariamente ele baixa o pkg e executa o comando e depois desinstala 
  - npx @angular/cli@17.0.0 new 2-fundamentos-dir-templ-decorat --style=scss --standalone=false --ssr=fase
  - npm run start


## @NgModule vs Standalone
- https://www.youtube.com/watch?v=iJrwuV73UHM&ab_channel=DevFortin
- https://www.youtube.com/watch?v=rwfvFST3Hp4&t=3s&ab_channel=DevFortin
- @NgModule
- Standalone
  - a partir da v17 já vem com a versão standalone


## Angular Material
- ng add @angular/material
- 

# Conceitos Angular
### Seletores
- ::ng-deep -> vai ajudar a acessar classe css dos componentes filhos que usamos nos componentes pais. tem que ter cuidado, pois é aplicado globalmente. ele perfura o view encapsulation de um componente 
- :host -> usado junto com o seletor ng-deep e que fará o isolamento as alteracoes do ng-deep no componente que usamos o host


### Encapsulation
- none: o arquivo scss do componente terá um comportamento global. ou seja, todo o css deste componente afetará os outros componentes
- Emulated: vem por padrão. a folha de estilo do componente nao vaza para fora. porém é afetado por estilos globais
- ShadowDom: nenhum estilo global irá afetar o componente, nem seu estilo irá afetar outros componentes

### Outros conceitos
- Componentes: São blocos de construção fundamentais do Angular, permitindo a criação de elementos HTML reutilizáveis e dinâmicos em nossa aplicação.

- Property Binding: Permite a atualização dinâmica das propriedades de elementos HTML com base em valores na classe do componente.

- Event Binding: Permite a resposta a eventos do usuário, como cliques ou teclas pressionadas, executando ações específicas definidas no componente.

- Attribute Binding: Possibilita a manipulação dinâmica dos atributos de elementos HTML, permitindo a adaptação do comportamento da interface do usuário conforme necessário.

- Style Binding: Permite a aplicação dinâmica de estilos CSS aos elementos HTML com base em valores na classe do componente.

- Class Binding: Facilita a adição dinâmica de classes CSS aos elementos HTML, proporcionando flexibilidade na estilização da interface do usuário.

- @Input (Decorator): Permite a comunicação entre componentes pais e filhos, enviando dados do componente pai para o componente filho.

- @Output (Decorator): Habilita a comunicação entre componentes filhos e pais, permitindo que os componentes filhos enviem dados de volta ao componente pai.

- Código Duplicado: Aborda a importância de evitar a duplicação de código através da prática de componentização, promovendo a reutilização e manutenibilidade do código.

- Two Way Data Binding: Permite a sincronização bidirecional de dados entre o template HTML e a classe do componente, garantindo uma atualização instantânea de ambas as fontes de dados.

- NgIf (Diretiva): Diretivas do Angular que permitem a renderização condicional de elementos e a adição dinâmica de classes CSS com base em condições.

- NgFor (Diretiva): Diretiva utilizada para iterar sobre uma coleção de dados, criando um elemento no DOM para cada item da coleção. Essencial para a renderização dinâmica de listas e elementos repetitivos no template HTML.

- NgStyle e NgClass (Diretivas): Diretivas que possibilitam a aplicação dinâmica de estilos e classes CSS aos elementos HTML com base em valores na classe do componente.

- Pipes: Introduz a utilização de pipes no Angular, que são transformadores de dados utilizados para formatar e manipular valores exibidos no template HTML.

## Diretiva
- ng g d nome


## Template Driven Forms
- criação de formulário

