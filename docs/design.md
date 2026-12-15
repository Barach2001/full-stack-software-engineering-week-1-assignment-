# Umoja Community — Design Document

## 1. User Stories

1. As a visitor, I want to browse public communities so I can discover groups that interest me.
2. As a visitor, I want to search communities by name so I can find a group quickly.
3. As a registered member, I want to create a community so people with shared interests can connect.
4. As a member, I want to view community details so I understand its purpose and access rules.
5. As a member, I want to join or leave a community so I can manage the groups I participate in.
6. As a community admin, I want to update community details so information stays accurate.
7. As a member, I want to publish posts and comments so I can participate in discussions.
8. As a platform admin, I want to manage users and reported content so the platform remains safe.

## 2. Roles

- **Admin:** Manages platform or community settings, membership, reported content, and content moderation within their authority. A member may be assigned as the admin of a community they create.
- **Member:** Creates a profile, discovers communities, joins or leaves groups, and creates posts and comments. Authentication and authorization will be implemented in a later iteration; Week 1 does not yet enforce roles.

## 3. Entities

| Entity | Fields |
|---|---|
| **User** | `id`, `fullName`, `email`, `passwordHash`, `role`, `createdAt`, `updatedAt` |
| **Community** | `id`, `name`, `description`, `type` (public/private/hybrid), `createdAt`, `createdBy` (User ID) |
| **Membership** | `id`, `userId`, `communityId`, `role` (admin/member), `joinedAt`, `status` |
| **Post** | `id`, `communityId`, `authorId`, `title`, `content`, `createdAt`, `updatedAt` |
| **Comment** | `id`, `postId`, `authorId`, `content`, `createdAt`, `updatedAt` |

The Week 1 Community runtime model has `id`, `name`, `description`, `type`, and `createdAt`. The `createdBy` relationship will be added with authentication and persistence.

## 4. API

All routes use the global `/api` prefix.

| Method | Endpoint | Purpose | Status |
|---|---|---|---|
| POST | `/api/auth/register` | Register a user | Planned |
| POST | `/api/auth/login` | Authenticate a user | Planned |
| GET | `/api/users/:id` | Get a user profile | Planned |
| GET | `/api/communities` | List communities; optional `search` filters by name | Implemented |
| GET | `/api/communities/:id` | Get one community; 404 if missing | Implemented |
| POST | `/api/communities` | Create a community | Implemented |
| PATCH | `/api/communities/:id` | Update a community | Planned |
| DELETE | `/api/communities/:id` | Delete a community | Planned |
| POST | `/api/communities/:id/members` | Join a community | Planned |
| DELETE | `/api/communities/:id/members/me` | Leave a community | Planned |
| GET | `/api/communities/:id/posts` | List community posts | Planned |
| POST | `/api/communities/:id/posts` | Create a post | Planned |
| GET | `/api/posts/:id/comments` | List post comments | Planned |
| POST | `/api/posts/:id/comments` | Add a comment | Planned |

### Week 1 implementation notes

- The module is organized under `src/core/communities`.
- `CommunitiesService` owns an in-memory array; data is lost when the server restarts.
- The controller delegates to the service, so replacing storage with MongoDB next week will not require controller changes.
- DTO validation rejects missing, invalid, or unexpected fields on creation.
- Unit tests cover creation, name filtering, listing, lookup, and missing-ID handling.
