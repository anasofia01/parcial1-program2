export const dataLibros = async (query) => {
	try {
		const response = await fetch(
			` https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=10`
		);

		if (!response.ok) {
			console.error('hay un error al traer la info');
			throw new Error('No esta ok esta petición');
		}

		const data = await response.json();
		console.log(data);
		return data.docs;
	} catch (error) {
		console.error("No se trajo la info", error);
		throw error;
	}
};