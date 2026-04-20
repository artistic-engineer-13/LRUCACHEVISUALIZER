#include <iostream>
#include <unordered_map>
#include <string>

using namespace std;

struct Node {
    int key;
    int value;
    Node* prev;
    Node* next;

    Node(int k, int v) : key(k), value(v), prev(nullptr), next(nullptr) {}
};

class LRUCache {
private:
    int capacity;
    unordered_map<int, Node*> cache;
    Node* head; // Dummy head (MRU side)
    Node* tail; // Dummy tail (LRU side)

    // Add a node right after head (mark as most recently used)
    void addNodeToFront(Node* node) {
        node->next = head->next;
        node->prev = head;
        head->next->prev = node;
        head->next = node;
    }

    // Remove a node from its current position
    void removeNode(Node* node) {
        Node* prevNode = node->prev;
        Node* nextNode = node->next;
        prevNode->next = nextNode;
        nextNode->prev = prevNode;
    }

    // Move an existing node to front (most recently used)
    void moveToFront(Node* node) {
        removeNode(node);
        addNodeToFront(node);
    }

    // Remove least recently used node (just before tail)
    Node* removeLRU() {
        Node* lru = tail->prev;
        if (lru == head) {
            return nullptr;
        }
        removeNode(lru);
        return lru;
    }

public:
    explicit LRUCache(int cap) : capacity(cap) {
        // Create dummy boundary nodes for easy insert/remove logic
        head = new Node(-1, -1);
        tail = new Node(-1, -1);
        head->next = tail;
        tail->prev = head;
    }

    ~LRUCache() {
        // Delete all real nodes
        Node* current = head->next;
        while (current != tail) {
            Node* nextNode = current->next;
            delete current;
            current = nextNode;
        }

        // Delete dummy nodes
        delete head;
        delete tail;
    }

    int get(int key) {
        // Key not found
        if (cache.find(key) == cache.end()) {
            return -1;
        }

        // Move accessed node to front and return value
        Node* node = cache[key];
        moveToFront(node);
        return node->value;
    }

    void put(int key, int value) {
        // If key exists, update value and move to front
        if (cache.find(key) != cache.end()) {
            Node* existing = cache[key];
            existing->value = value;
            moveToFront(existing);
            return;
        }

        // Insert new node at front
        Node* node = new Node(key, value);
        cache[key] = node;
        addNodeToFront(node);

        // If over capacity, evict LRU node
        if (static_cast<int>(cache.size()) > capacity) {
            Node* lru = removeLRU();
            if (lru != nullptr) {
                cache.erase(lru->key);
                delete lru;
            }
        }
    }

    void printCacheState(const string& label = "") {
        if (!label.empty()) {
            cout << label << "\n";
        }

        cout << "Cache state (MRU -> LRU): ";
        Node* current = head->next;

        if (current == tail) {
            cout << "[empty]";
        } else {
            while (current != tail) {
                cout << "(" << current->key << ":" << current->value << ")";
                if (current->next != tail) {
                    cout << " -> ";
                }
                current = current->next;
            }
        }

        cout << "\n\n";
    }
};

int main() {
    LRUCache cache(3);

    cache.printCacheState("Initial state");

    cache.put(1, 10);
    cache.printCacheState("After put(1, 10)");

    cache.put(2, 20);
    cache.printCacheState("After put(2, 20)");

    cache.put(3, 30);
    cache.printCacheState("After put(3, 30)");

    int value = cache.get(1);
    cout << "get(1) => " << value << "\n";
    cache.printCacheState("After get(1) [1 moves to front]");

    cache.put(4, 40);
    cache.printCacheState("After put(4, 40) [LRU should be evicted]");

    cout << "get(2) => " << cache.get(2) << " (expected -1 if evicted)\n";
    cache.printCacheState("Final state");

    return 0;
}
