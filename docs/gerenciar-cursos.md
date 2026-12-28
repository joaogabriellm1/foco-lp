# Gerenciar Cursos — FOCO Capacitação

## Acessar o painel

Acesse pelo navegador:

```
https://seudominio.com.br/admin/cursos
```

---

## Cadastrar novo curso

1. Clique no botão **+ Novo Curso** (canto superior direito)
2. Preencha os campos:
   - **Nome do curso** — ex: `Uroanálise – Urina Tipo I (EAS)`
   - **Disponibilidade** — `Disponível` (aparece o botão de inscrição) ou `Em breve` (aparece lista de espera)
   - **Descrição** — breve texto exibido no card ao passar o mouse
3. Clique em **Escolher arquivo** para enviar a imagem do card
   - Formatos aceitos: JPG, PNG, WEBP
   - Tamanho máximo: 5 MB
   - Dimensão recomendada: proporção retrato (ex: 345 × 640 px)
4. Clique em **Salvar**

O curso aparece imediatamente no carrossel da landing page.

---

## Editar curso

1. Na tabela, localize o curso desejado
2. Clique em **Editar**
3. Altere os campos necessários
4. Para trocar a imagem, clique em **Escolher arquivo** e selecione a nova foto
5. Clique em **Salvar**

---

## Excluir curso

1. Na tabela, localize o curso desejado
2. Clique em **Excluir**
3. Confirme a exclusão na janela de confirmação

> A exclusão é permanente. A imagem do card **não** é removida do servidor automaticamente.

---

## Alterar ordem dos cursos

A ordem do carrossel é definida pelo campo **Ordem** (coluna na tabela). Quanto menor o número, mais à frente o curso aparece.

Para alterar, edite o curso e ajuste o campo `sort_order` diretamente no banco de dados, ou entre em contato com o desenvolvedor para habilitar edição de ordem pelo painel.

---

## Mudar disponibilidade

Para anunciar um curso que ainda não tem turma aberta:

1. Edite o curso
2. Troque **Disponibilidade** para `Em breve`
3. Salve

O botão do card passa a exibir **Entrar na lista de espera** com mensagem direcionada ao WhatsApp.

Quando a turma abrir, repita o processo e selecione `Disponível`.

---

## Imagens dos cursos

As imagens enviadas pelo painel ficam salvas em:

```
servidor: www/.next/standalone/public/courses/
URL pública: /courses/nome-do-arquivo-timestamp.jpg
```

São preservadas automaticamente a cada novo deploy — não é necessário reenviar.
