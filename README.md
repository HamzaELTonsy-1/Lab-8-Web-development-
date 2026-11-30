# CSE343 Web Development - Lab 8

Mini-Twitter REST API implemented with Node.js and Express. Data is stored in JavaScript arrays and objects, as required by the lab.

## Run the project

1. Open a terminal in this folder.
2. Install the dependencies:

   ```bash
   npm install
   ```

3. Start the server:

   ```bash
   npm start
   ```

4. The server runs at `http://localhost:3000`.

## Endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/posts` | Get all posts |
| POST | `/posts` | Create a post |
| PUT | `/posts/:id` | Update a post |
| DELETE | `/posts/:id` | Delete a post |
| POST | `/posts/:id/comments` | Add a comment to a post |
| GET | `/posts/:id/comments` | Get comments for a post |

## Example requests

### Create a post

`POST http://localhost:3000/posts`

Body (JSON):

```json
{
  "title": "My first post",
  "content": "Hello from Lab 8!"
}
```

### Get all posts

`GET http://localhost:3000/posts`

### Update a post

`PUT http://localhost:3000/posts/1`

Body (JSON):

```json
{
  "title": "Updated title",
  "content": "Updated content"
}
```

### Delete a post

`DELETE http://localhost:3000/posts/1`

### Add a comment

`POST http://localhost:3000/posts/1/comments`

Body (JSON):

```json
{
  "content": "Nice post!"
}
```

### Get comments

`GET http://localhost:3000/posts/1/comments`

## Notes

- Posts and comments are stored in memory, not in a database.
- Data resets when the server restarts.
- Post and comment IDs are generated automatically.
- The API returns JSON responses and uses HTTP status codes for success and errors.
