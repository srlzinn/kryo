/* ============================================================
   TERRAMAR GRILL — main.js
   Funcionalidades:
     1. Navbar scroll effect
     2. Mobile menu toggle
     3. Cardápio dinâmico via dados JSON
     4. Filtro de categorias
     5. Scroll reveal animation
   ============================================================ */

// ============================================================
// 1. DADOS DO CARDÁPIO (simulando JSON de backend)
// ============================================================
const menuData = [
    /* ---- MAIS PEDIDOS ---- */
    {
      id: 1,
      categoria: "mais-pedidos",
      nome: "Monte sua salada!",
      descricao: "Monte do seu jeito com ingredientes frescos e selecionados.",
      preco: "R$ 19,90",
      imagem: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&q=80"
    },
    {
      id: 2,
      categoria: "mais-pedidos",
      nome: "Camarão Terramar",
      descricao: "Especialidade da casa. Arroz cremoso com camarão empanado.",
      preco: "R$ 89,90",
      imagem: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=500&q=80"
    },
    {
      id: 3,
      categoria: "mais-pedidos",
      nome: "Coca Cola Zero Lata 350ml",
      descricao: "Refrigerante zero açúcar.",
      preco: "R$ 8,00",
      imagem: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=500&q=80"
    },
    {
      id: 4,
      categoria: "mais-pedidos",
      nome: "Água Mineral Com Gás 500ml",
      descricao: "Água mineral com gás.",
      preco: "R$ 5,00",
      imagem: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=500&q=80"
    },
    {
      id: 5,
      categoria: "mais-pedidos",
      nome: "Stella Artois 600ml",
      descricao: "Cerveja premium belga.",
      preco: "R$ 17,00",
      imagem: "https://images.unsplash.com/photo-1608270586620-248524c67de9?w=500&q=80"
    },
    {
      id: 6,
      categoria: "mais-pedidos",
      nome: "Coca Cola Lata 350ml",
      descricao: "Refrigerante tradicional.",
      preco: "R$ 8,00",
      imagem: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=500&q=80"
    },

    /* ---- COMBOS INDIVIDUAIS ---- */
    {
      id: 7,
      categoria: "combos",
      nome: "Hambúrguer de Carne de Sol + Refri + Chips",
      descricao: "Hambúrguer de carne de sol, refrigerante e chips de batata doce.",
      preco: "R$ 49,00",
      imagem: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80"
    },
    {
      id: 8,
      categoria: "combos",
      nome: "Camarão Pomodoro + Refri Grátis",
      descricao: "Tagliatelle com camarão ao molho pomodoro e bacon.",
      preco: "R$ 56,00",
      imagem: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=500&q=80"
    },
    {
      id: 9,
      categoria: "combos",
      nome: "Massa Fresca com Iscas de Filé + Refri Grátis",
      descricao: "Tagliatelle ao molho branco com filé mignon em tiras.",
      preco: "R$ 54,90",
      imagem: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=500&q=80"
    },
    {
      id: 10,
      categoria: "combos",
      nome: "Hambúrguer de Camarão + Refri + Chips",
      descricao: "Hambúrguer de camarão, refrigerante e chips de batata doce.",
      preco: "R$ 52,00",
      imagem: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=500&q=80"
    },
    {
      id: 11,
      categoria: "combos",
      nome: "Hambúrguer de Picanha + Refri + Chips",
      descricao: "Hambúrguer de picanha, refrigerante e chips de batata doce.",
      preco: "R$ 55,00",
      imagem: "https://images.unsplash.com/photo-1596956470007-2c609fa70547?w=500&q=80"
    },

    /* ---- LINHA FIT ---- */
    {
      id: 12,
      categoria: "fit",
      nome: "Monte sua salada!",
      descricao: "Opção saudável para montar do seu jeito.",
      preco: "R$ 19,90",
      imagem: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&q=80"
    },
    {
      id: 13,
      categoria: "fit",
      nome: "Adicional de Sobrecoxa Desossada",
      descricao: "Sobrecoxa de frango desossada grelhada.",
      preco: "R$ 12,00",
      imagem: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=500&q=80"
    },

    /* ---- HAMBÚRGUERES ---- */
    {
      id: 14,
      categoria: "hamburgueres",
      nome: "Hambúrguer de Frango Empanado",
      descricao: "Pão de hambúrguer, frango empanado, molho tonkatsu, molho aioli, alface, tomate e cebola.",
      preco: "R$ 29,90",
      imagem: "https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=500&q=80"
    },
    {
      id: 15,
      categoria: "hamburgueres",
      nome: "Hambúrguer de Carne de Sol",
      descricao: "Pão brioche, carne de sol desfiada, queijo coalho, molho roti, alface, vinagrete e geleia de pimenta.",
      preco: "R$ 36,90",
      imagem: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=500&q=80"
    },
    {
      id: 16,
      categoria: "hamburgueres",
      nome: "Hambúrguer de Camarão",
      descricao: "Pão brioche, camarão, molho aioli, alface, tomate e cebola roxa.",
      preco: "R$ 39,90",
      imagem: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=500&q=80"
    },
    {
      id: 17,
      categoria: "hamburgueres",
      nome: "Hambúrguer de Picanha",
      descricao: "Pão brioche, picanha, queijo muçarela, molho aioli, tomate, cebola roxa e vinagrete.",
      preco: "R$ 42,90",
      imagem: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80"
    },

    /* ---- ENTRADAS ---- */
    {
      id: 18,
      categoria: "entradas",
      nome: "Chips de Batata Doce",
      descricao: "Chips de batata doce artesanais super crocantes. Temperadas com sal e páprica defumada.",
      preco: "R$ 16,90",
      imagem: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=500&q=80"
    },
    {
      id: 19,
      categoria: "entradas",
      nome: "Batata Frita",
      descricao: "Batata frita com queijo coalho.",
      preco: "R$ 25,00",
      imagem: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=500&q=80"
    },
    {
      id: 20,
      categoria: "entradas",
      nome: "Queijo Milaneza",
      descricao: "Queijo coalho empanado e geleia de pimenta.",
      preco: "R$ 35,00",
      imagem: "https://images.unsplash.com/photo-1531749668029-2db88e4276c7?w=500&q=80"
    },
    {
      id: 21,
      categoria: "entradas",
      nome: "Pastel em Lâminas com Carne de Sol Tostado",
      descricao: "Pastel com carne de sol refogada e molho roti.",
      preco: "R$ 32,90",
      imagem: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=500&q=80"
    },
    {
      id: 22,
      categoria: "entradas",
      nome: "Camarão Empanado",
      descricao: "Camarão empanado e molho aioli.",
      preco: "R$ 45,90",
      imagem: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=500&q=80"
    },
    {
      id: 23,
      categoria: "entradas",
      nome: "Filé com Fritas",
      descricao: "Filé mignon em tiras, molho roti, acompanha batata frita com queijo muçarela.",
      preco: "R$ 45,90",
      imagem: "https://images.unsplash.com/photo-1544025162-d76694265947?w=500&q=80"
    },

    /* ---- EXECUTIVOS ---- */
    {
      id: 24,
      categoria: "executivos",
      nome: "Porco Oriental",
      descricao: "Steak de copa lombo com molho tonkatsu, arroz branco e chips artesanais de batata doce.",
      preco: "R$ 35,90",
      imagem: "https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=500&q=80"
    },
    {
      id: 25,
      categoria: "executivos",
      nome: "Strogonoff de Frango",
      descricao: "Strogonoff de frango, acompanha arroz de alho e batata palha.",
      preco: "R$ 37,90",
      imagem: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=500&q=80"
    },
    {
      id: 26,
      categoria: "executivos",
      nome: "Bife Acebolado",
      descricao: "Bife bovino acebolado, puxado no molho roti, guarnecido com chips de batata doce artesanal e arroz branco.",
      preco: "R$ 35,90",
      imagem: "https://images.unsplash.com/photo-1544025162-d76694265947?w=500&q=80"
    },
    {
      id: 27,
      categoria: "executivos",
      nome: "Filé Mignon Ao Molho Roti",
      descricao: "Filé mignon em tiras, molho roti, farofa de cebola, batata frita e arroz branco.",
      preco: "R$ 52,90",
      imagem: "https://images.unsplash.com/photo-1544025162-d76694265947?w=500&q=80"
    },

    /* ---- CREMOSOS ---- */
    {
      id: 28,
      categoria: "cremosos",
      nome: "Carne de Sol Regional Cremoso",
      descricao: "Arroz cremoso, carne de sol desfiada, molho branco, molho roti, queijo muçarela, queijo coalho, chips de batata doce e geleia de pimenta.",
      preco: "R$ 89,90",
      imagem: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=500&q=80"
    },
    {
      id: 29,
      categoria: "cremosos",
      nome: "Camarão Terramar",
      descricao: "Arroz cremoso, camarão empanado, molho branco, queijo muçarela e chips de batata doce.",
      preco: "R$ 89,90",
      imagem: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=500&q=80"
    },
    {
      id: 30,
      categoria: "cremosos",
      nome: "Cremoso de Filé Mignon",
      descricao: "Arroz cremoso, filé mignon em tiras, molho branco e queijo muçarela.",
      preco: "R$ 89,90",
      imagem: "https://images.unsplash.com/photo-1544025162-d76694265947?w=500&q=80"
    },
    {
      id: 31,
      categoria: "cremosos",
      nome: "Filé de Peixe à Delícia",
      descricao: "Arroz à grega, filé de peixe, banana, molho branco e queijo muçarela.",
      preco: "R$ 89,90",
      imagem: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500&q=80"
    },
    {
      id: 32,
      categoria: "cremosos",
      nome: "Cremoso de Caranguejo",
      descricao: "Arroz Cremoso, filé de caranguejo, molho branco e patinhas de caranguejo empanadas.",
      preco: "R$ 95,00",
      imagem: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=500&q=80"
    },
    {
      id: 33,
      categoria: "cremosos",
      nome: "Camarão Terramar (4 Pessoas)",
      descricao: "Arroz cremoso, camarão empanado, molho branco, queijo mussarela e chips de batata doce.",
      preco: "R$ 165,00",
      imagem: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=500&q=80"
    },

    /* ---- GRELHADOS ---- */
    {
      id: 34,
      categoria: "grelhados",
      nome: "Frango Grelhado Desossado (2 pessoas)",
      descricao: "Sobrecoxas desossadas marinadas e grelhadas. Acompanha purê de batatas e legumes salteados.",
      preco: "R$ 49,90",
      imagem: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=500&q=80"
    },
    {
      id: 35,
      categoria: "grelhados",
      nome: "Frango Grelhado Desossado (4 pessoas)",
      descricao: "Sobrecoxas desossadas marinadas e grelhadas. Acompanha purê de batatas e legumes salteados.",
      preco: "R$ 89,90",
      imagem: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=500&q=80"
    },
    {
      id: 36,
      categoria: "grelhados",
      nome: "Peixe Grelhado (2 Pessoas)",
      descricao: "Peixe grelhado suculento com fatias de limão, acompanha purê de batatas e legumes salteados.",
      preco: "R$ 65,90",
      imagem: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500&q=80"
    },
    {
      id: 37,
      categoria: "grelhados",
      nome: "Picanha (2 Pessoas)",
      descricao: "Steaks de picanha nobre com molho chimichurri. Acompanhado de purê regional de macaxeira.",
      preco: "R$ 99,90",
      imagem: "https://images.unsplash.com/photo-1544025162-d76694265947?w=500&q=80"
    },
    {
      id: 38,
      categoria: "grelhados",
      nome: "Picanha (4 Pessoas)",
      descricao: "Steaks de picanha nobre com molho chimichurri. Acompanhado de purê regional de macaxeira.",
      preco: "R$ 155,00",
      imagem: "https://images.unsplash.com/photo-1544025162-d76694265947?w=500&q=80"
    },

    /* ---- À LA CARTE ---- */
    {
      id: 39,
      categoria: "a-la-carte",
      nome: "Parmegiana de Frango (2 Pessoas)",
      descricao: "Sobrecoxa de frango desossada, empanada, com molho pomodoro artesanal. Acompanhada de purê rústico de batatas.",
      preco: "R$ 69,90",
      imagem: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=500&q=80"
    },
    {
      id: 40,
      categoria: "a-la-carte",
      nome: "Parmegiana de Frango (4 Pessoas)",
      descricao: "Sobrecoxa de frango desossada, empanada, com molho pomodoro artesanal. Acompanhada de purê rústico de batatas.",
      preco: "R$ 119,90",
      imagem: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=500&q=80"
    },
    {
      id: 41,
      categoria: "a-la-carte",
      nome: "Parmegiana de Filé (2 Pessoas)",
      descricao: "Bifes de filé mignon, empanados, com molho pomodoro artesanal e queijo gratinado. Acompanhados de purê rústico de batatas.",
      preco: "R$ 109,90",
      imagem: "https://images.unsplash.com/photo-1544025162-d76694265947?w=500&q=80"
    },
    {
      id: 42,
      categoria: "a-la-carte",
      nome: "Parmegiana de Filé (4 Pessoas)",
      descricao: "Bifes de filé mignon, empanados, com molho pomodoro artesanal e queijo gratinado. Acompanhados de purê rústico de batatas.",
      preco: "R$ 160,00",
      imagem: "https://images.unsplash.com/photo-1544025162-d76694265947?w=500&q=80"
    },

    /* ---- MASSAS ---- */
    {
      id: 43,
      categoria: "massas",
      nome: "Camarão Pomodoro",
      descricao: "Tagliatelle, Camarão, molho pomodoro e bacon em pedaços.",
      preco: "R$ 65,90",
      imagem: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=500&q=80"
    },
    {
      id: 44,
      categoria: "massas",
      nome: "Massa Fresca com Iscas de Filé",
      descricao: "Tagliatelle, molho branco, queijo parmesão e filé mignon em tiras.",
      preco: "R$ 65,90",
      imagem: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=500&q=80"
    },

    /* ---- GUARNIÇÕES ---- */
    {
      id: 45,
      categoria: "guarnicoes",
      nome: "Arroz Branco",
      descricao: "Arroz branco soltinho.",
      preco: "R$ 10,50",
      imagem: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500&q=80"
    },
    {
      id: 46,
      categoria: "guarnicoes",
      nome: "Arroz à Grega",
      descricao: "Arroz com legumes coloridos.",
      preco: "R$ 14,90",
      imagem: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500&q=80"
    },
    {
      id: 47,
      categoria: "guarnicoes",
      nome: "Baião no Leite de Coco",
      descricao: "Baião de dois cremoso com leite de coco.",
      preco: "R$ 17,90",
      imagem: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500&q=80"
    },
    {
      id: 48,
      categoria: "guarnicoes",
      nome: "Tropeiro de Cuscuz",
      descricao: "Cuscuz nordestino com charque, bacon e ovos.",
      preco: "R$ 17,90",
      imagem: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500&q=80"
    },
    {
      id: 49,
      categoria: "guarnicoes",
      nome: "Purê de Batatas",
      descricao: "Purê de batatas cremoso.",
      preco: "R$ 11,90",
      imagem: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=500&q=80"
    },
    {
      id: 50,
      categoria: "guarnicoes",
      nome: "Purê de Macaxeira",
      descricao: "Purê de macaxeira tradicional.",
      preco: "R$ 13,00",
      imagem: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=500&q=80"
    },
    {
      id: 51,
      categoria: "guarnicoes",
      nome: "Vinagrete de Feijão Verde",
      descricao: "Vinagrete tradicional com feijão verde.",
      preco: "R$ 12,90",
      imagem: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500&q=80"
    },
    {
      id: 52,
      categoria: "guarnicoes",
      nome: "Salada Verde",
      descricao: "Mix de folhas verdes frescas.",
      preco: "R$ 12,00",
      imagem: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&q=80"
    },
    {
      id: 53,
      categoria: "guarnicoes",
      nome: "Salada Tropical",
      descricao: "Alface, tomate, cebola roxa, cebolinha, laranja, molho mostarda e mel e azeite.",
      preco: "R$ 13,50",
      imagem: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&q=80"
    },
    {
      id: 54,
      categoria: "guarnicoes",
      nome: "Geleia de Pimenta",
      descricao: "Geleia artesanal de pimenta.",
      preco: "R$ 5,00",
      imagem: "https://images.unsplash.com/photo-1585652757141-8837f8f0f63c?w=500&q=80"
    },
    {
      id: 55,
      categoria: "guarnicoes",
      nome: "Maionese Aioli",
      descricao: "Maionese com alho.",
      preco: "R$ 5,00",
      imagem: "https://images.unsplash.com/photo-1585652757141-8837f8f0f63c?w=500&q=80"
    },
    {
      id: 56,
      categoria: "guarnicoes",
      nome: "Molho Tonkatsu",
      descricao: "Molho oriental agridoce.",
      preco: "R$ 5,00",
      imagem: "https://images.unsplash.com/photo-1585652757141-8837f8f0f63c?w=500&q=80"
    },
    {
      id: 57,
      categoria: "guarnicoes",
      nome: "Molho Roti",
      descricao: "Molho tradicional de carne.",
      preco: "R$ 6,00",
      imagem: "https://images.unsplash.com/photo-1585652757141-8837f8f0f63c?w=500&q=80"
    },
    {
      id: 58,
      categoria: "guarnicoes",
      nome: "Vinagrete",
      descricao: "Vinagrete tradicional.",
      preco: "R$ 6,00",
      imagem: "https://images.unsplash.com/photo-1585652757141-8837f8f0f63c?w=500&q=80"
    },
    {
      id: 59,
      categoria: "guarnicoes",
      nome: "Ovo Cozido",
      descricao: "Ovo cozido no ponto certo.",
      preco: "R$ 3,00",
      imagem: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=500&q=80"
    },
    {
      id: 60,
      categoria: "guarnicoes",
      nome: "Ovo Frito",
      descricao: "Ovo frito com gema mole.",
      preco: "R$ 4,00",
      imagem: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=500&q=80"
    },
    {
      id: 61,
      categoria: "guarnicoes",
      nome: "Bacon",
      descricao: "Bacon crocante.",
      preco: "R$ 8,50",
      imagem: "https://images.unsplash.com/photo-1528607929212-2636ec44253e?w=500&q=80"
    },
    {
      id: 62,
      categoria: "guarnicoes",
      nome: "Feijoada Completa (G)",
      descricao: "Acompanha arroz branco, vinagrete, farofa, couve passada na manteiga e torresmo da casa.",
      preco: "R$ 69,90",
      imagem: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&q=80"
    },
    {
      id: 63,
      categoria: "guarnicoes",
      nome: "Panelada (P)",
      descricao: "Acompanha arroz, farofa e vinagrete.",
      preco: "R$ 37,90",
      imagem: "https://images.unsplash.com/photo-1544025162-d76694265947?w=500&q=80"
    },
    {
      id: 64,
      categoria: "guarnicoes",
      nome: "Panelada (G)",
      descricao: "Acompanha arroz, farofa e vinagrete.",
      preco: "R$ 65,90",
      imagem: "https://images.unsplash.com/photo-1544025162-d76694265947?w=500&q=80"
    },

    /* ---- BEBIDAS ---- */
    {
      id: 65,
      categoria: "bebidas",
      nome: "Água Mineral Sem Gás 500ml",
      descricao: "Água mineral natural.",
      preco: "R$ 4,00",
      imagem: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=500&q=80"
    },
    {
      id: 66,
      categoria: "bebidas",
      nome: "Água Mineral Com Gás 500ml",
      descricao: "Água mineral com gás.",
      preco: "R$ 5,00",
      imagem: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=500&q=80"
    },
    {
      id: 67,
      categoria: "bebidas",
      nome: "Coca Cola Lata 350ml",
      descricao: "Refrigerante tradicional.",
      preco: "R$ 8,00",
      imagem: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=500&q=80"
    },
    {
      id: 68,
      categoria: "bebidas",
      nome: "Coca Cola Zero Lata 350ml",
      descricao: "Refrigerante zero açúcar.",
      preco: "R$ 8,00",
      imagem: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=500&q=80"
    },
    {
      id: 69,
      categoria: "bebidas",
      nome: "Guaraná Antarctica Lata 350ml",
      descricao: "Refrigerante de guaraná.",
      preco: "R$ 8,00",
      imagem: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=500&q=80"
    },
    {
      id: 70,
      categoria: "bebidas",
      nome: "Guaraná Antarctica Zero Lata 350ml",
      descricao: "Refrigerante de guaraná zero açúcar.",
      preco: "R$ 8,00",
      imagem: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=500&q=80"
    },
    {
      id: 71,
      categoria: "bebidas",
      nome: "Fanta Laranja Lata 350ml",
      descricao: "Refrigerante de laranja.",
      preco: "R$ 8,00",
      imagem: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=500&q=80"
    },
    {
      id: 72,
      categoria: "bebidas",
      nome: "Fanta Uva Lata",
      descricao: "Refrigerante de uva.",
      preco: "R$ 8,00",
      imagem: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=500&q=80"
    },
    {
      id: 73,
      categoria: "bebidas",
      nome: "H2Oh Limão Pet 500ml",
      descricao: "Água saborizada limão.",
      preco: "R$ 10,00",
      imagem: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=500&q=80"
    },
    {
      id: 74,
      categoria: "bebidas",
      nome: "Cerveja Heineken 600ml",
      descricao: "Cerveja premium holandesa.",
      preco: "R$ 17,00",
      imagem: "https://images.unsplash.com/photo-1608270586620-248524c67de9?w=500&q=80"
    },
    {
      id: 75,
      categoria: "bebidas",
      nome: "Stella Artois 600ml",
      descricao: "Cerveja premium belga.",
      preco: "R$ 17,00",
      imagem: "https://images.unsplash.com/photo-1608270586620-248524c67de9?w=500&q=80"
    },
    {
      id: 76,
      categoria: "bebidas",
      nome: "Spaten 600ml",
      descricao: "Cerveja alemã.",
      preco: "R$ 15,00",
      imagem: "https://images.unsplash.com/photo-1608270586620-248524c67de9?w=500&q=80"
    },
    {
      id: 77,
      categoria: "bebidas",
      nome: "Original 600ml",
      descricao: "Cerveja brasileira.",
      preco: "R$ 15,00",
      imagem: "https://images.unsplash.com/photo-1608270586620-248524c67de9?w=500&q=80"
    },
    {
      id: 78,
      categoria: "bebidas",
      nome: "Império 600ml",
      descricao: "Cerveja brasileira.",
      preco: "R$ 14,00",
      imagem: "https://images.unsplash.com/photo-1608270586620-248524c67de9?w=500&q=80"
    },
    {
      id: 79,
      categoria: "bebidas",
      nome: "Cajuína 500ml",
      descricao: "Bebida tradicional nordestina.",
      preco: "R$ 12,00",
      imagem: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=500&q=80"
    },
    {
      id: 80,
      categoria: "bebidas",
      nome: "Pepsi Black",
      descricao: "Refrigerante zero açúcar.",
      preco: "R$ 8,00",
      imagem: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=500&q=80"
    },
    {
      id: 81,
      categoria: "bebidas",
      nome: "Soda Limonada Lata",
      descricao: "Refrigerante de limão.",
      preco: "R$ 8,00",
      imagem: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=500&q=80"
    },
    {
      id: 82,
      categoria: "bebidas",
      nome: "Skol Beats Caipirinha Lata 269ml",
      descricao: "Bebida alcoólica sabor caipirinha.",
      preco: "R$ 12,00",
      imagem: "https://images.unsplash.com/photo-1608270586620-248524c67de9?w=500&q=80"
    },
    {
      id: 83,
      categoria: "bebidas",
      nome: "Skol Beats (Azul) Lata 269ml",
      descricao: "Bebida alcoólica.",
      preco: "R$ 12,00",
      imagem: "https://images.unsplash.com/photo-1608270586620-248524c67de9?w=500&q=80"
    },
    {
      id: 84,
      categoria: "bebidas",
      nome: "Johnnie Walker (Dose)",
      descricao: "Whisky escocês.",
      preco: "R$ 15,00",
      imagem: "https://images.unsplash.com/photo-1608270586620-248524c67de9?w=500&q=80"
    },
    {
      id: 85,
      categoria: "bebidas",
      nome: "Caipirinha",
      descricao: "Drink tradicional brasileiro.",
      preco: "R$ 15,00",
      imagem: "https://images.unsplash.com/photo-1608270586620-248524c67de9?w=500&q=80"
    },

    /* ---- SUCOS ---- */
    {
      id: 86,
      categoria: "bebidas",
      nome: "Suco de Acerola",
      descricao: "Suco natural de acerola.",
      preco: "R$ 12,50",
      imagem: "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=500&q=80"
    },
    {
      id: 87,
      categoria: "bebidas",
      nome: "Suco de Caju",
      descricao: "Suco natural de caju.",
      preco: "R$ 12,50",
      imagem: "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=500&q=80"
    },
    {
      id: 88,
      categoria: "bebidas",
      nome: "Suco de Cajá",
      descricao: "Suco natural de cajá.",
      preco: "R$ 12,50",
      imagem: "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=500&q=80"
    },
    {
      id: 89,
      categoria: "bebidas",
      nome: "Suco de Abacaxi com Hortelã",
      descricao: "Suco natural refrescante.",
      preco: "R$ 14,00",
      imagem: "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=500&q=80"
    },
    {
      id: 90,
      categoria: "bebidas",
      nome: "Suco de Maracujá",
      descricao: "Suco natural de maracujá.",
      preco: "R$ 14,00",
      imagem: "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=500&q=80"
    },

    /* ---- SOBREMESAS ---- */
    {
      id: 91,
      categoria: "sobremesas",
      nome: "Mousse de Chocolate com Maracujá",
      descricao: "Mousse cremoso de chocolate com calda de maracujá.",
      preco: "R$ 22,00",
      imagem: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=500&q=80"
    }
  ];
  
  // ============================================================
  // 2. MAPEAMENTO DE LABELS DAS CATEGORIAS
  // ============================================================
  const categorias = [
    { slug: "todas",        label: "Todos"          },
    { slug: "mais-pedidos", label: "Mais Pedidos"   },
    { slug: "combos",       label: "Combos"         },
    { slug: "fit",          label: "Linha Fit"      },
    { slug: "hamburgueres", label: "Hambúrgueres"   },
    { slug: "entradas",     label: "Entradas"       },
    { slug: "executivos",   label: "Executivos"     },
    { slug: "cremosos",     label: "Cremosos"       },
    { slug: "grelhados",    label: "Grelhados"      },
    { slug: "a-la-carte",   label: "À La Carte"     },
    { slug: "massas",       label: "Massas"         },
    { slug: "guarnicoes",   label: "Guarnições"     },
    { slug: "bebidas",      label: "Bebidas"        },
    { slug: "sobremesas",   label: "Sobremesas"     }
  ];
  
  // ============================================================
  // 3. RENDERIZAR FILTROS DE CATEGORIA
  // ============================================================
  function renderFilters() {
    const container = document.getElementById("cardapioFilters");
    if (!container) return;
  
    container.innerHTML = categorias.map((cat, i) => `
      <button
        class="filter-btn${i === 0 ? " active" : ""}"
        data-categoria="${cat.slug}"
        aria-pressed="${i === 0}"
      >
        ${cat.label}
      </button>
    `).join("");
  
    // Adiciona eventos nos botões de filtro
    container.querySelectorAll(".filter-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        // Atualiza estado ativo
        container.querySelectorAll(".filter-btn").forEach(b => {
          b.classList.remove("active");
          b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-pressed", "true");
  
        // Filtra cards
        filterCards(btn.dataset.categoria);
      });
    });
  }
  
  // ============================================================
  // 4. RENDERIZAR CARDS DO CARDÁPIO
  // ============================================================
  function renderMenuCards() {
    const grid = document.getElementById("cardapioGrid");
    if (!grid) return;
  
    grid.innerHTML = menuData.map(item => `
      <article class="menu-card reveal" data-categoria="${item.categoria}">
        <div class="menu-card-img-wrap">
          <img
            class="menu-card-img"
            src="${item.imagem}"
            alt="${item.nome}"
            loading="lazy"
          />
          <span class="menu-card-category">${getCategoryLabel(item.categoria)}</span>
        </div>
        <div class="menu-card-body">
          <h3 class="menu-card-name">${item.nome}</h3>
          <p class="menu-card-desc">${item.descricao}</p>
          <div class="menu-card-footer">
            <span class="menu-card-price">${item.preco}</span>
            <button
              class="menu-card-btn"
              onclick="pedirNoWhatsApp('${encodeURIComponent(item.nome)}', '${encodeURIComponent(item.preco)}')"
              aria-label="Pedir ${item.nome} no WhatsApp"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.118 1.522 5.855L.057 23.882a.5.5 0 0 0 .614.644l6.278-1.645A11.942 11.942 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.796 9.796 0 0 1-5.003-1.373l-.358-.213-3.726.976.999-3.638-.234-.374A9.784 9.784 0 0 1 2.182 12c0-5.416 4.402-9.818 9.818-9.818S21.818 6.584 21.818 12 17.416 21.818 12 21.818z"/>
              </svg>
              Pedir
            </button>
          </div>
        </div>
      </article>
    `).join("");
  
    // Dispara reveals para cards já visíveis
    setTimeout(checkReveals, 100);
  }
  
  // ============================================================
  // 5. FILTRAR CARDS POR CATEGORIA
  // ============================================================
  function filterCards(categoria) {
    const cards = document.querySelectorAll(".menu-card");
  
    cards.forEach(card => {
      const match = categoria === "todas" || card.dataset.categoria === categoria;
  
      if (match) {
        card.classList.remove("hidden");
        // Pequena animação de reaparecimento
        card.style.opacity = "0";
        card.style.transform = "translateY(20px)";
        requestAnimationFrame(() => {
          setTimeout(() => {
            card.style.transition = "opacity .4s ease, transform .4s ease";
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
          }, 50);
        });
      } else {
        card.classList.add("hidden");
      }
    });
  }
  
  // ============================================================
  // 6. HELPER: LABEL DA CATEGORIA
  // ============================================================
  function getCategoryLabel(slug) {
    const map = {
      "mais-pedidos":  "Mais Pedidos",
      "combos":        "Combos",
      "fit":           "Linha Fit",
      "hamburgueres":  "Hambúrgueres",
      "entradas":      "Entradas",
      "executivos":    "Executivos",
      "cremosos":      "Cremosos",
      "grelhados":     "Grelhados",
      "a-la-carte":    "À La Carte",
      "massas":        "Massas",
      "guarnicoes":    "Guarnições",
      "bebidas":       "Bebidas",
      "sobremesas":    "Sobremesas"
    };
    return map[slug] || slug;
  }
  
  // ============================================================
  // 7. PEDIR PELO WHATSAPP
  // ============================================================
  function pedirNoWhatsApp(nomeCodificado, precoCodificado) {
    const nome  = decodeURIComponent(nomeCodificado);
    const preco = decodeURIComponent(precoCodificado);
    const msg   = `Olá! Gostaria de pedir o seguinte item do cardápio:%0A%0A🍽️ *${nome}*%0A💰 ${preco}%0A%0APoderia me ajudar?`;
    window.open(`https://wa.me/5586999999999?text=${msg}`, "_blank");
  }
  
  // ============================================================
  // 8. NAVBAR SCROLL EFFECT
  // ============================================================
  function initNavbarScroll() {
    const navbar = document.getElementById("navbar");
    if (!navbar) return;
  
    function handleScroll() {
      if (window.scrollY > 60) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }
    }
  
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // checar estado inicial
  }
  
  // ============================================================
  // 9. MOBILE MENU TOGGLE
  // ============================================================
  function initMobileMenu() {
    const toggle  = document.getElementById("navToggle");
    const menu    = document.getElementById("navMenu");
    const links   = menu ? menu.querySelectorAll("a") : [];
  
    if (!toggle || !menu) return;
  
    toggle.addEventListener("click", () => {
      const isOpen = menu.classList.toggle("open");
      toggle.classList.toggle("active", isOpen);
      toggle.setAttribute("aria-expanded", isOpen);
      document.body.style.overflow = isOpen ? "hidden" : "";
    });
  
    // Fechar ao clicar em link
    links.forEach(link => {
      link.addEventListener("click", () => {
        menu.classList.remove("open");
        toggle.classList.remove("active");
        toggle.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
    });
  
    // Fechar ao clicar fora
    document.addEventListener("click", (e) => {
      if (!menu.contains(e.target) && !toggle.contains(e.target) && menu.classList.contains("open")) {
        menu.classList.remove("open");
        toggle.classList.remove("active");
        toggle.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      }
    });
  }
  
  // ============================================================
  // 10. SMOOTH SCROLL REVEAL
  // ============================================================
  function initScrollReveal() {
    // Adiciona classe 'reveal' nos elementos alvo
    const targets = document.querySelectorAll(
      ".sobre-content, .sobre-images, .badge, .evento-card, .depoimento-card, .info-item, .footer-col, .footer-brand"
    );
    targets.forEach(el => el.classList.add("reveal"));
  
    checkReveals();
    window.addEventListener("scroll", checkReveals, { passive: true });
  }
  
  function checkReveals() {
    const elements = document.querySelectorAll(".reveal:not(.visible)");
    const threshold = window.innerHeight * 0.88;
  
    elements.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < threshold) {
        el.classList.add("visible");
      }
    });
  }
  
  // ============================================================
  // 11. ACTIVE NAV LINK ON SCROLL (highlight current section)
  // ============================================================
  function initActiveNav() {
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-link");
  
    function updateActive() {
      let current = "";
      sections.forEach(section => {
        const top = section.getBoundingClientRect().top;
        if (top <= 100) current = section.id;
      });
  
      navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${current}`) {
          link.classList.add("active");
        }
      });
    }
  
    window.addEventListener("scroll", updateActive, { passive: true });
  }
  
  // ============================================================
  // 12. INIT — DOM LOADED
  // ============================================================
  document.addEventListener("DOMContentLoaded", () => {
    renderFilters();
    renderMenuCards();
    initNavbarScroll();
    initMobileMenu();
    initScrollReveal();
    initActiveNav();
  });