Comparación con FastAPI

¿Qué te resultó más intuitivo: definir modelos con Sequelize o con SQLAlchemy/Pydantic?

A mí se me hizo más fácil entender Sequelize. En FastAPI tienes que definir el modelo en un archivo y aparte crear otro esquema con Pydantic solo para validar los datos, entonces terminas escribiendo básicamente lo mismo dos veces en dos lugares distintos. Con Sequelize solo defines el modelo una vez con sequelize.define() y ya, se siente más directo y menos repetitivo.

¿Qué diferencias notas en cómo cada framework maneja los errores (try/except en Python vs .then()/.catch() en Node)?

Prefiero cómo se manejan los errores con .then()/.catch(). Al principio parecía más raro que un simple try/except, pero ya usándolo se entiende bien: si algo sale bien entra al .then(), si algo falla entra al .catch(),

¿Cuál de los dos te tomó menos tiempo desplegar en Render y por qué?

Con FastAPI me tomó menos tiempo desplegar. Solo tuve que configurar el comando de build (pip install -r requirements.txt) y el de arranque (uvicorn main:app --host 0.0.0.0 --port $PORT), y conectar la base de datos con una sola variable, DATABASE_URL. En cambio en este proyecto de Node tuve que configurar varias variables de entorno por separado (host, usuario, contraseña, nombre de la base, SSL, etc.), lo que hizo el proceso un poco más largo.

Endpoints disponibles

POST /api/customer/create/ — Crear un cliente
GET /api/customer/ — Listar todos los clientes
GET /api/customer/status — Listar solo clientes activos
GET /api/customer/:id — Obtener un cliente por id
PUT /api/customer/update/:id — Actualizar un cliente
DELETE /api/customer/delete/:id — Eliminar un cliente
DELETE /api/customer/delete/ — Eliminar todos los clientes
POST /api/auth/signup — Registrar un usuario
POST /api/auth/signin — Iniciar sesión (devuelve un JWT)
POST /api/pago/crear-sesion — Crear una sesión de pago con Stripe
POST /api/pago/webhook — Recibir confirmaciones de pago de Strip
