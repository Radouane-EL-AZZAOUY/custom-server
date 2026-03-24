IMAGE_NAME  := custom-server
.PHONY: help build run down logs clean

help:
	@echo "custom-server (plain Docker, single container):"
	@echo "  make build - Build the Docker image"
	@echo "  make run   - Build and run the container"
	@echo "  make down  - Stop and remove the container"
	@echo "  make logs  - Follow container logs"
	@echo "  make clean - Stop container, remove image and volume"

build:
	docker build -t $(IMAGE_NAME) .

run: clean build
	@echo "Creating volume if needed..."
	-docker volume create form-data
	@echo "Starting server..."
	docker run -d --name $(IMAGE_NAME) -p 8082:80 -v form-data:/app/data $(IMAGE_NAME)
	@echo "Done. Open http://localhost:8082"

down:
	-docker stop $(IMAGE_NAME)
	-docker rm $(IMAGE_NAME)

logs:
	docker logs -f $(IMAGE_NAME)

clean: down
	-docker rmi $(IMAGE_NAME)
	-docker volume rm form-data
