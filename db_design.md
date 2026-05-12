## guests

```sql
CREATE TABLE guests(

    guest_id UUID PRIMARY KEY,

    full_name VARCHAR(255) NOT NULL,

    email VARCHAR(255) UNIQUE,

    phone VARCHAR(30) UNIQUE,

    preferred_channel VARCHAR(50),

    total_bookings INT DEFAULT 0,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);
```

stores unified guest profiles across all channels.

---

## properties

```sql
CREATE TABLE properties(

    property_id UUID PRIMARY KEY,

    property_name VARCHAR(255) NOT NULL,

    location VARCHAR(255),

    max_guests INT,

    base_price DECIMAL(10,2),

    is_active BOOLEAN DEFAULT TRUE,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);
```

stores property related information.

---

## reservations

```sql
CREATE TABLE reservations(

    reservation_id UUID PRIMARY KEY,

    guest_id UUID REFERENCES guests(guest_id),

    property_id UUID REFERENCES properties(property_id),

    booking_ref VARCHAR(100) UNIQUE NOT NULL,

    source VARCHAR(50),

    total_guests INT,

    check_in DATE,

    check_out DATE,

    reservation_status VARCHAR(50),

    total_amount DECIMAL(10,2),

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);
```

stores reservation and booking details.

---

## conversations

```sql
CREATE TABLE conversations(

    conversation_id UUID PRIMARY KEY,

    guest_id UUID REFERENCES guests(guest_id),

    reservation_id UUID REFERENCES reservations(reservation_id),

    channel VARCHAR(50) NOT NULL,

    conversation_status VARCHAR(50) DEFAULT 'active',

    last_message_at TIMESTAMP,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);
```

acts as the communication thread between guests and reservations.

---

## messages

```sql
CREATE TABLE messages(

    message_id UUID PRIMARY KEY,

    conversation_id UUID REFERENCES conversations(conversation_id),

    guest_id UUID REFERENCES guests(guest_id),

    source VARCHAR(50) NOT NULL,

    message_direction VARCHAR(20) NOT NULL,

    message_text TEXT NOT NULL,

    query_type VARCHAR(100),

    confidence_score DECIMAL(3,2),

    ai_drafted BOOLEAN DEFAULT FALSE,

    agent_edited BOOLEAN DEFAULT FALSE,

    auto_sent BOOLEAN DEFAULT FALSE,

    message_status VARCHAR(50) DEFAULT 'pending',

    sent_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);
```

stores all inbound and outbound communication from every platform in one unified table.

---

## agents

```sql
CREATE TABLE agents(

    agent_id UUID PRIMARY KEY,

    full_name VARCHAR(255),

    email VARCHAR(255) UNIQUE,

    role VARCHAR(100),

    is_active BOOLEAN DEFAULT TRUE,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);
```

stores support agent information.

---

## message_reviews

```sql
CREATE TABLE message_reviews(

    review_id UUID PRIMARY KEY,

    message_id UUID REFERENCES messages(message_id),

    agent_id UUID REFERENCES agents(agent_id),

    was_modified BOOLEAN DEFAULT FALSE,

    review_notes TEXT,

    reviewed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);
```

tracks human review and editing activity on ai generated replies.

---

## ai_logs

```sql
CREATE TABLE ai_logs(

    ai_log_id UUID PRIMARY KEY,

    message_id UUID REFERENCES messages(message_id),

    model_used VARCHAR(100),

    prompt_tokens INT,

    response_tokens INT,

    response_time_ms INT,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);
```

stores ai analytics and model level metadata.

---

