virtual:
	virtualenv venv

exit:
    deactivate

install:
    pip3 install -r requirement.txt

## Run in development
dev:
	@gunicorn -w 1 main:start_app --bind 0.0.0.0:8080 --worker-class aiohttp.worker.GunicornUVLoopWebWorker  --timeout 120 --graceful-timeout 120 --access-logfile '-' --reload

## Run in production
prod:
	@gunicorn -w 2 main:start_app --bind 0.0.0.0:8080 --worker-class aiohttp.worker.GunicornUVLoopWebWorker  --timeout 120 --graceful-timeout 120 --access-logfile '-'