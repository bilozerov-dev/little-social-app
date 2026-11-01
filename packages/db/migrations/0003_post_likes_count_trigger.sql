-- Custom SQL migration file, put your code below! --
CREATE OR REPLACE FUNCTION post_likes_count_sync() RETURNS trigger AS $$
BEGIN
    IF TG_OP = 'INSERT' THEN
        UPDATE posts SET likes_count = likes_count + 1 WHERE id = NEW.post_id;
    ELSIF TG_OP = 'DELETE' THEN
        UPDATE posts SET likes_count = likes_count - 1 WHERE id = OLD.post_id;
    END IF;
    RETURN NULL;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER post_likes_count_sync
AFTER INSERT OR DELETE ON post_likes
FOR EACH ROW EXECUTE FUNCTION post_likes_count_sync()