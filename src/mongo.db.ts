import mongoose from 'mongoose'

// Resuelve y valida la URI de conexión a MongoDB desde variables de entorno
export const resolveMongoUri = (): string => {
	const uri = process.env.MONGODB_URI?.trim()

	if (!uri) {
		throw new Error('MONGODB_URI is required')
	}

	return uri
}

// Establece la conexión con la base de datos MongoDB
export const connectMongoDb = async (): Promise<typeof mongoose> => {
	const mongoUri = resolveMongoUri()

	return mongoose.connect(mongoUri)
}

// Cierra la conexión con MongoDB
export const disconnectMongoDb = async (): Promise<void> => {
	if (mongoose.connection.readyState !== 0) {
		await mongoose.connection.close()
	}
}
