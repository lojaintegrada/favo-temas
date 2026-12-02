# Changelog — litheme

## Não publicado

- Páginas do tema passam para o formato v4. Nada muda na loja para o cliente final.
- As vitrines da home (Destaques, Lançamentos e Mais Vendidos) passam a ser blocos, com o título configurável.
- Os banners (principal, tarja, mini banners e banners de vitrine) passam a ser blocos em todas as páginas que exibem banner.
- Cada bloco de banner ganha a opção "Proporção da imagem". "Original" mantém o comportamento de hoje, em que a altura segue a imagem enviada. "Padronizada" recorta a imagem numa proporção fixa: banner principal 4:5 no celular e 5:2 no computador, mini banner quadrado, vitrine 8:5 e tarja 6:1.
- Os blocos de banner principal, mini banners e banners de vitrine ganham a opção de mostrar ou esconder o título do banner sobre a imagem. Por padrão o título continua aparecendo.
- Banners de vitrine: cada bloco define a partir de qual banner começa, quantos mostra e quantos ficam por linha no computador (1, 2 ou 3). Assim a página pode ter vários blocos de vitrine, cada um com uma parte da lista.
- Na home, o primeiro bloco de banners de vitrine passa a mostrar os banners 1 e 2, e o segundo, do 3º em diante. Antes a lista era dividida ao meio, então lojas com um número de banners de vitrine diferente de 4 veem a divisão mudar.

## 75 — 2026-12-01

- HTMX atualizado da versão 4.0.1 para a 4.0.2. Corrige falha na troca de conteúdo no Chrome 124 a 145.
- Para quem ativou "reduzir movimento" no sistema, os drawers (busca, menu, minicart, filtros), modais, dropdowns e menus passam a abrir e fechar sem animação.

## 74 — 2026-12-01

- Promoções de brinde com mais de uma opção: o carrinho e o minicart mostram, abaixo dos itens, os brindes disponíveis para o cliente escolher. O brinde é escolhido ao selecionar a variação, sem botão de confirmar; brinde sem variação tem o botão "Escolher este brinde". Com mais de 3 brindes, o carrinho mostra um resumo que abre a lista completa.
- Ao clicar em "Finalizar compra" sem ter escolhido o brinde, o cliente é perguntado se quer escolher o brinde ou continuar sem ele. "Escolher brinde" leva até a escolha.
- O brinde escolhido pelo cliente ganha o botão de remover, que devolve a escolha para o seletor. Brindes concedidos automaticamente continuam sem esse botão.
- Botões "Aplicar cupom" e "Remover cupom": o ícone de carregamento deixa de ocupar espaço vazio ao lado do texto e passa a aparecer no lugar dele enquanto o cupom é processado.
- Card de produto: passa a mostrar a chamada da promoção do produto junto das outras etiquetas. Quando há mais de uma promoção, aparece só a primeira.
- Página de produto: acima da marca e do nome aparecem as etiquetas "Frete Grátis", o percentual de desconto e as chamadas das promoções do produto. Antes, a página não mostrava nenhuma dessas etiquetas.
- Carrinho e minicart: cada item mostra em verde as promoções já aplicadas a ele e em amarelo o que falta para ganhar uma promoção. Quando o item tem uma promoção "leve X, pague Y", as promoções de desconto percentual ou em valor do item não aparecem.
- Etiquetas do card de produto ("Lançamento", "Frete Grátis", desconto) ficam menores e com fundo claro, em vez da cor sólida.

## 72 — 2026-11-11

- Acessibilidade: o botão de busca do cabeçalho passa a ter o nome "Buscar" anunciado corretamente por leitores de tela. Os fundos escuros dos drawers de busca, menu, minicart e filtros deixam de usar um atributo ARIA inválido, apontado pelo Lighthouse.
- Mensagens que a loja deixa pendentes para exibir na próxima página (por exemplo, acessar `/checkout` não tendo nenhum produto adicionado) agora aparecem como notificação (toast) quando essa página carrega. Antes, o tema não mostrava essas mensagens.
- Erros ao usar o carrinho, cupom, frete e formulários agora mostram o motivo (por exemplo, "Informe o código do cupom." ou "CEP inválido."). Antes, aparecia sempre "Falha ao executar ação", e sem a cor de erro.
- Ao adicionar ou atualizar um produto do carrinho, a mensagem de sucesso deixa de aparecer junto com um aviso (por exemplo, "Quantidade desejada não disponível em estoque" ou "Produto sem estoque"). Agora aparece só o aviso.

## 71 — 2026-11-03

- HTMX atualizado da versão 2.0.8 para a 4.0.1.

## 70 — 2026-11-03

- Lojas com preço restrito a clientes logados: para visitantes sem login, o preço aparece como "R$ \*\*\*" no card e na página de produto, sem preço riscado, parcelamento, desconto à vista nem badge de desconto. Antes, o valor podia aparecer em branco ou como R$ 0,00.
- Lojas com preço restrito: o card de produto deixa de mostrar o botão de compra rápida para visitantes sem login.
- Lojas com preço restrito: na página de produto, o botão de comprar dá lugar a "Identifique-se para ver preço", que leva ao login e depois volta para o produto. O botão flutuante de compra, o link "mais formas de pagamento", o modal de formas de pagamento e o cálculo de frete não aparecem.
- Produto sob consulta com variações agora mostra o botão "Consulte o preço" e esconde o botão flutuante e o cálculo de frete antes de o cliente escolher uma variação. Antes, aparecia o botão de comprar desabilitado.

## 69 — 2026-11-03

- Atualiza a biblioteca de estilos do tema (Tailwind CSS 4.3.3 e daisyUI 5.7.50).
- Atualiza a biblioteca dos carrosséis (Embla Carousel 9.0.0-rc04).

## 68 — 2026-10-28

- Painéis de calcular frete, cupom, avise-me, produto sob consulta e compra rápida, o botão sobre a galeria do produto, as bandeiras de pagamento do rodapé e a mensagem de sucesso da newsletter passam a usar a cor de superfície do tema em vez de branco fixo. Na paleta padrão nada muda; em lojas com cores personalizadas, essas áreas ficam na mesma cor dos menus laterais e do carrinho.
- Ícones de atendimento, quantidade no carrinho, fechar, minha conta, busca, menu de categorias, filtros e newsletter passam a seguir a cor de texto do tema, em vez de um preto fixo.
- O ícone de aviso do produto esgotado e do produto sob consulta segue a cor de erro do tema, e a estrela da nota das avaliações segue a cor de alerta.
- Aviso de brinde no carrinho passa a usar o fundo da loja e uma borda pontilhada neutra, em vez de cinza fixo com borda na cor principal.

## 67 — 2026-10-21

- Número de itens do carrinho no cabeçalho é atualizado sozinho quando fica mais de 5 minutos sem atualização ou quando a aba volta a ficar visível. Antes, ele podia mostrar itens de um carrinho que já estava vazio.

## 66 — 2026-10-21

- Vitrines da home, recomendações do produto, resultados de categoria, marca e busca e sugestões do carrinho passam a enviar o evento de visualização de lista de produtos (`view_item_list`) para o Google Analytics e o GTM, com preço e posição de cada produto.
- Cliques em produtos dessas listas passam a informar a lista de origem e a posição do produto.
- Evento de visualização do compre junto passa a enviar o preço dos produtos, que antes chegava vazio.

## 65 — 2026-10-06

- Pagamento com Pagaleve no modal de formas de pagamento agora mostra cada parcela com o mesmo valor e o prazo: a 1ª no ato da compra e as demais a cada 15 dias.
- Parcelas no modal de formas de pagamento aparecem com texto menor.
- Tarja de parcelamento no banner deixou de dizer "no cartão", já que o parcelamento pode valer para outros meios de pagamento.

## 62 — 2026-08-26

- Primeira versão do tema litheme.
