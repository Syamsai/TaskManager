def test_create_list_and_read_task(client):
    response = client.post("/tasks", json={"title": "  Learn FastAPI  "})
    assert response.status_code == 201
    task = response.json()
    assert task["title"] == "Learn FastAPI"
    assert task["status"] == "pending"
    assert task["created_at"].endswith("Z")

    assert client.get("/tasks").json() == [task]
    assert client.get(f"/tasks/{task['id']}").json() == task
    assert client.get("/tasks/999").status_code == 404


def test_create_rejects_invalid_task(client):
    response = client.post("/tasks", json={"title": " "})
    assert response.status_code == 422


def test_cors_preflight(client):
    response = client.options(
        "/tasks",
        headers={
            "Origin": "http://localhost:5173",
            "Access-Control-Request-Method": "POST",
            "Access-Control-Request-Headers": "content-type",
        },
    )
    assert response.status_code == 200
    assert response.headers["access-control-allow-origin"] == "http://localhost:5173"


def test_update_and_delete_task(client):
    task = client.post("/tasks", json={"title": "Original"}).json()
    task_id = task["id"]
    response = client.put(
        f"/tasks/{task_id}",
        json={
            "title": "Updated",
            "description": "Notes",
            "status": "completed",
            "priority": "high",
            "due_date": "2027-01-15",
        },
    )
    assert response.status_code == 200
    updated = response.json()
    assert updated["title"] == "Updated"
    assert updated["status"] == "completed"
    assert updated["created_at"] == task["created_at"]
    assert client.get(f"/tasks/{task_id}").json() == updated
    assert client.put(f"/tasks/{task_id}", json={"title": ""}).status_code == 422

    deleted = client.delete(f"/tasks/{task_id}")
    assert deleted.status_code == 204
    assert deleted.content == b""
    assert client.get(f"/tasks/{task_id}").status_code == 404
    assert client.delete(f"/tasks/{task_id}").status_code == 404
    assert client.put(f"/tasks/{task_id}", json={"title": "Missing"}).status_code == 404
