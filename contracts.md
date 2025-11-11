# Contratos API - WeBrand

## Dados Mockados (mock.js)

### Dados em Mock:
- Informações da empresa (nome, tagline, logos)
- Conteúdo do hero section
- Informações "Sobre"
- Método MARCA (5 etapas)
- Lista de serviços (6 itens)
- Diferenciais (4 itens)
- FAQ (5 perguntas/respostas)
- Informações de contato

### Funcionalidades Frontend Atuais:
- Navegação suave entre seções
- Formulário de contato (apenas frontend - limpa após submit)
- Accordion FAQ (animação shadcn)
- Toasts para feedback de ações

---

## Backend - Implementação Necessária

### 1. **POST /api/contact** - Envio de Formulário de Contato

**Request Body:**
```json
{
  "name": "string (required)",
  "email": "string (required, email format)",
  "phone": "string (required)",
  "message": "string (optional)"
}
```

**Response Success (201):**
```json
{
  "success": true,
  "message": "Mensagem enviada com sucesso",
  "id": "mongodb_object_id"
}
```

**Response Error (400):**
```json
{
  "success": false,
  "error": "Mensagem de erro específica"
}
```

**MongoDB Collection:** `contacts`

**Schema:**
```python
{
  "_id": ObjectId,
  "name": str,
  "email": str,
  "phone": str,
  "message": str (optional),
  "created_at": datetime,
  "status": str (default: "new") # "new", "contacted", "converted"
}
```

---

## Integração Frontend ↔ Backend

### Mudanças Necessárias no Frontend:

**Arquivo:** `/app/frontend/src/pages/Home.jsx`

**Função handleSubmit - ANTES (mock):**
```javascript
const handleSubmit = (e) => {
  e.preventDefault();
  toast({
    title: "Mensagem enviada!",
    description: "Entraremos em contato em breve.",
  });
  setFormData({ name: '', email: '', phone: '', message: '' });
};
```

**Função handleSubmit - DEPOIS (com backend):**
```javascript
const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const handleSubmit = async (e) => {
  e.preventDefault();
  
  try {
    const response = await axios.post(`${BACKEND_URL}/api/contact`, formData);
    
    if (response.data.success) {
      toast({
        title: "Mensagem enviada!",
        description: "Entraremos em contato em breve.",
      });
      setFormData({ name: '', email: '', phone: '', message: '' });
    }
  } catch (error) {
    toast({
      title: "Erro ao enviar",
      description: error.response?.data?.error || "Tente novamente mais tarde.",
      variant: "destructive"
    });
  }
};
```

**Imports necessários:**
```javascript
import axios from 'axios';
```

---

## Backend - Estrutura de Arquivos

### Criar/Modificar:

1. **/app/backend/models/contact.py** (novo)
   - Modelo Pydantic para Contact
   - Validações de email e campos obrigatórios

2. **/app/backend/server.py** (modificar)
   - Adicionar endpoint POST /api/contact
   - Conectar com MongoDB
   - Validação de dados
   - Tratamento de erros

---

## Ordem de Implementação

### Fase 1: Backend
1. ✅ Criar modelo Contact em `/app/backend/models/contact.py`
2. ✅ Criar endpoint POST /api/contact em `server.py`
3. ✅ Testar endpoint com curl/Postman
4. ✅ Validar salvamento no MongoDB

### Fase 2: Integração Frontend
1. ✅ Adicionar axios call no handleSubmit
2. ✅ Adicionar tratamento de erros
3. ✅ Testar fluxo completo
4. ✅ Validar feedback visual (toasts)

### Fase 3: Validações e Melhorias
1. ✅ Validação de email no backend
2. ✅ Rate limiting (opcional)
3. ✅ Sanitização de inputs
4. ✅ Logs de requisições

---

## Notas Importantes

- **Sem autenticação necessária** para formulário de contato
- **CORS já configurado** no backend
- **MongoDB já conectado** via MONGO_URL
- **Formulário simples** - não precisa de envio de email (apenas salva no DB)
- Dados mockados em `mock.js` permanecem para conteúdo estático do site
